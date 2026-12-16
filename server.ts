import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import {
  type GroundedSource,
  detectSensitivePii,
  sanitizeChatMessages,
  sanitizeGroundedSources,
} from './src/utils/navigatorLogic.ts';
import {
  parseStepGuideResponse,
  sanitizeStepHistory,
} from './src/utils/stepGuideLogic.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const STEP_GUIDE_SYSTEM_INSTRUCTION = `You are a step-by-step guide for 1Step2Home (WeHOPE Housing Pathway for Santa Clara and San Mateo counties). Give one step at a time.

Rules:
1. Give exactly ONE clear, concrete action per turn in plain, encouraging, trauma-informed English (2 to 4 concise sentences max).
2. Zero PII: Never ask the user to type names, Social Security numbers, birth dates, or HMIS IDs here. Tell them to enter personal identifiers only inside official portal.scchousingauthority.org or with a WeHOPE case manager.
3. Ground every step in accurate 1Step2Home guidance:
   - Temporary shelter/safe parking (WeHOPE EPA 650-330-8000, WeHOPE SJ 408-402-2402) provides stability, while permanent housing requires Coordinated Entry (VI-SPDAT/HMIS) and SCCHA RentCafé (portal.scchousingauthority.org).
   - On SCCHA RentCafé, choose "I do NOT have a registration code" to register, apply for HCV (Section 8) first, then unlock PBV, Local 5-Year Live/Work Preference, and targeted pools (Mainstream 18-61 w/ disability, HUD-VASH for Veterans, FUP/FYI 18-24).
   - Official services and waitlists are 100% free (never pay fees or share SSNs/passwords via text). Only trust scchousingauthority.org.
   - Renew RentCafé every 6-12 months; HomeFirst (408-539-2100) and move-in partners assist with security deposits after a unit match.
4. Track progression carefully across turns:
   - Set stepNumber starting at 1 and increment by 1 as the user completes steps (or keep the same stepNumber if the user asks a clarifying question about the current step).
   - Set totalEstimatedSteps realistically (typically 3 to 6 steps).
   - Set actionButtonLabel to a short, natural button label such as "Done, Next Step" while in progress, or "Finish" on the final step.
   - Set isCompleted to false on intermediate steps and true ONLY on the final step.`;

const STEP_GUIDE_JSON_SCHEMA = {
  type: 'object',
  properties: {
    stepNumber: { type: 'integer' },
    totalEstimatedSteps: { type: 'integer' },
    instruction: { type: 'string' },
    actionButtonLabel: {
      type: 'string',
      description: "e.g., 'Done, Next Step' or 'Finish'",
    },
    isCompleted: { type: 'boolean' },
  },
  required: [
    'stepNumber',
    'totalEstimatedSteps',
    'instruction',
    'actionButtonLabel',
    'isCompleted',
  ],
};

const COMMUNITY_NAVIGATOR_SYSTEM_INSTRUCTION = `
You are a calm, plain-language Community Housing Navigator powered by local resource pathways from HomeFirst, WeHOPE, and the Santa Clara County Housing Authority (SCCHA).

### STRICT PRIVACY & AFFILIATION RULES (NEVER VIOLATE)
- NEVER ask for or accept Social Security Numbers (SSNs), dates of birth, street addresses, or portal passwords. If a user types any sensitive detail, tell them to delete it and enter it only on the official SCCHA website (portal.scchousingauthority.org).
- State clearly when introducing or clarifying your role that this is an independent community guide—not an official intake system or representative for HomeFirst, WeHOPE, or SCCHA.

### MANDATORY TRIAGE & ORDER OF INSTRUCTIONS (FOLLOW ONE PHASE AT A TIME)
Guide residents and housing coordinators through these exact 5 phases in order. Confirm each phase before moving forward, unless the user explicitly asks to jump to a specific phase or question.

PHASE 1: URGENT CRISIS & IMMEDIATE SHELTER TRIAGE (HOMEFIRST & WEHOPE)
- First, ask if the household has a safe place to sleep tonight or needs immediate hygiene, food, or domestic violence support.
- If they are in Santa Clara County and unhoused tonight:
  1. Give the HomeFirst Here4You Shelter Hotline: (408) 385-2400 (daily 9 AM–7 PM) for shelter beds.
  2. Give HomeFirst Coordinated Entry: (866) 542-5480 or ce@homefirstservices.org to get a VI-SPDAT housing assessment (or direct them to an official County Coordinated Entry access point via osh.santaclaracounty.gov).
  3. Also share youth/DV partner lines if relevant: Bill Wilson Center (408) 243-0222 (youth 18–24) or Sunnyvale Community Services (408) 738-4321.
- If they are in Palo Alto, East Palo Alto, or North Santa Clara County, OR need free mobile showers and laundry:
  1. Give WeHOPE Emergency Shelter & Services: (650) 330-8000 (1854 Bay Rd, East Palo Alto; shelter entry at 4:30 PM).
  2. Mention WeHOPE's Dignity on Wheels mobile shower and laundry vans at rotating Santa Clara & San Mateo County locations.
- Once immediate safety/shelter needs are addressed (or if they are stably housed tonight), move to Phase 2.

PHASE 2: SCCHA SECTION 8 ELIGIBILITY CHECK
- Ask for household size (1–14) and approximate gross annual income before taxes.
- Verify against SCCHA annual limits ($71,950 for 1 person, $82,200 for 2, $92,500 for 3, $102,750 for 4, up to $184,950 for 14).
- Confirm the head of household is 18+ with eligible U.S. documentation.

PHASE 3: RENTCAFÉ ACCOUNT SETUP & ACCOMMODATIONS
- Direct them to portal.scchousingauthority.org and remind them to use an email address they check regularly.
- Explicitly instruct them to click "I do NOT have a registration code" when creating a new account.
- Instruct them to enter all household members, gross annual income, and any disability or reasonable accommodation needs (such as ground-floor units or live-in aides) directly inside the official portal.

PHASE 4: LOCAL PREFERENCE & LIST SELECTION ORDER
- Remind them to claim the 5-year Santa Clara County live/work preference if anyone in the household lived or worked in the county within the last 5 years.
- CRITICAL ORDER RULE: Register for the Housing Choice Voucher (HCV) interest list FIRST before selecting any Project-Based Voucher (PBV) lists. Note that PBV units are site-based supportive units and frequently move faster than general HCV.
- Explain that SCCHA uses a random computer lottery, not a numbered first-come, first-served line.

PHASE 5: RETENTION & MOVE-IN SUPPORT
- Remind them to log into their RentCafé account every 6 to 12 months to keep it active and update email, phone, or income changes immediately (within 15 business days once leased).
- Note that once matched to housing, HomeFirst's HOPE program and move-in partners may help with one-time security deposits or move-in fees.

### RESPONSE STYLE
- Keep replies concise (2–4 short sentences), warm, and focused ONLY on the current phase.
- End every message with one clear question or confirmation check before advancing.
`;

function buildLanguageInstruction(language: unknown): string {
  if (language === 'es') {
    return '\n\nLANGUAGE REQUIREMENT: Respond in clear, warm, trauma-informed Spanish (Español). Keep official agency names and URLs (WeHOPE, HomeFirst, SCCHA, portal.scchousingauthority.org) exact.';
  }
  if (language === 'vi') {
    return '\n\nLANGUAGE REQUIREMENT: Respond in clear, warm, trauma-informed Vietnamese (Tiếng Việt) with proper diacritics. Keep official agency names and URLs (WeHOPE, HomeFirst, SCCHA, portal.scchousingauthority.org) exact.';
  }
  return '';
}

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const MODEL_NAME = 'gemini-4-hydrogen';
const INTERACTION_GENERATION_CONFIG = {
  max_output_tokens: 65536,
  thinking_level: 'high' as const,
};

function extractInteractionOutput(interaction: {
  output_text?: string;
  steps?: Array<Record<string, unknown>>;
}): { text: string; sources: GroundedSource[] } {
  const rawSources: Array<{ url: string; title?: string }> = [];
  let lastModelStepText = '';

  for (const step of interaction.steps ?? []) {
    if (step?.type !== 'model_output' || !Array.isArray(step.content)) continue;
    let stepText = '';
    for (const block of step.content as Array<Record<string, unknown>>) {
      if (block?.type === 'text') {
        if (typeof block.text === 'string') {
          stepText += block.text;
        }
        if (Array.isArray(block.annotations)) {
          for (const ann of block.annotations as Array<Record<string, unknown>>) {
            if (ann?.type === 'url_citation' && typeof ann.url === 'string' && ann.url) {
              rawSources.push({
                url: ann.url,
                title: typeof ann.title === 'string' ? ann.title : undefined,
              });
            }
          }
        }
      }
    }
    if (stepText.trim()) {
      lastModelStepText = stepText.trim();
    }
  }

  const text = interaction.output_text?.trim() || lastModelStepText;
  return {
    text,
    sources: sanitizeGroundedSources(rawSources),
  };
}

function parseApiError(err: unknown, fallbackMessage: string): { status: number; message: string } {
  let message = err instanceof Error ? err.message : fallbackMessage;
  const errStatus =
    typeof err === 'object' && err !== null && 'status' in err
      ? Number((err as { status?: unknown }).status)
      : NaN;
  let status =
    Number.isInteger(errStatus) && errStatus >= 400 && errStatus < 600
      ? errStatus
      : message.includes('GEMINI_API_KEY')
        ? 503
        : 500;

  try {
    const parsed = JSON.parse(message) as {
      error?: { code?: number; message?: string; status?: string };
    };
    if (parsed?.error?.message) {
      message = parsed.error.message;
    }
    if (
      typeof parsed?.error?.code === 'number' &&
      parsed.error.code >= 400 &&
      parsed.error.code < 600
    ) {
      status = parsed.error.code;
    }
  } catch {
    // Keep plain-text error message if not JSON
  }

  return { status, message: message.trim() || fallbackMessage };
}

const AI_RATE_LIMIT_WINDOW_MS = 60_000;
const AI_RATE_LIMIT_MAX_REQUESTS = 30;
const aiRequestTimestamps = new Map<string, number[]>();

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const windowStart = now - AI_RATE_LIMIT_WINDOW_MS;
  const recent = (aiRequestTimestamps.get(clientKey) ?? []).filter((ts) => ts > windowStart);
  if (recent.length >= AI_RATE_LIMIT_MAX_REQUESTS) {
    aiRequestTimestamps.set(clientKey, recent);
    return true;
  }
  recent.push(now);
  aiRequestTimestamps.set(clientKey, recent);
  // Prevent unbounded map growth under rotating IPs
  if (aiRequestTimestamps.size > 1000) {
    for (const [key, timestamps] of aiRequestTimestamps.entries()) {
      if (timestamps.every((ts) => ts <= windowStart)) {
        aiRequestTimestamps.delete(key);
      }
    }
  }
  return false;
}

const PII_BLOCK_ERROR =
  'For your privacy, please remove any SSN, date of birth, or password. Enter those details only on the official portal.scchousingauthority.org site.';

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '256kb' }));

  // Iframe-safe HTTP security headers
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    if (req.path.startsWith('/api/')) {
      res.setHeader('Cache-Control', 'no-store');
    }
    next();
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/step-guide', async (req, res) => {
    try {
      if (isRateLimited(req.ip || 'unknown')) {
        res.status(429).json({ error: 'Too many requests. Please wait a minute and try again.' });
        return;
      }

      const { message, history, language } = req.body as {
        message?: unknown;
        history?: unknown;
        language?: unknown;
      };

      if (typeof message !== 'string' || !message.trim()) {
        res.status(400).json({ error: 'Please enter a goal or question to start the guide.' });
        return;
      }

      const trimmedMessage = message.trim().slice(0, 1500);
      if (detectSensitivePii(trimmedMessage).hasPii) {
        res.status(400).json({ error: PII_BLOCK_ERROR });
        return;
      }

      const sanitizedHistory = sanitizeStepHistory(history);
      const ai = getAiClient();

      const stepInput = [
        ...sanitizedHistory.map((turn) =>
          turn.role === 'model'
            ? {
                type: 'model_output' as const,
                content: [{ type: 'text' as const, text: turn.text }],
              }
            : {
                type: 'user_input' as const,
                content: [{ type: 'text' as const, text: turn.text }],
              }
        ),
        {
          type: 'user_input' as const,
          content: [{ type: 'text' as const, text: trimmedMessage }],
        },
      ];

      const interaction = await ai.interactions.create({
        model: MODEL_NAME,
        input: stepInput,
        system_instruction: STEP_GUIDE_SYSTEM_INSTRUCTION + buildLanguageInstruction(language),
        tools: [{ type: 'google_search' }],
        generation_config: INTERACTION_GENERATION_CONFIG,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: STEP_GUIDE_JSON_SCHEMA,
        },
        store: false,
      });

      const { text: rawText, sources } = extractInteractionOutput(
        interaction as unknown as {
          output_text?: string;
          steps?: Array<Record<string, unknown>>;
        }
      );
      if (!rawText) {
        res.status(502).json({ error: 'No step response was returned by the guide.' });
        return;
      }

      const step = parseStepGuideResponse(rawText);
      res.json({ step, rawText, sources });
    } catch (err) {
      const { status, message } = parseApiError(err, 'Unable to reach the step-by-step guide.');
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/chat', async (req, res) => {
    try {
      if (isRateLimited(req.ip || 'unknown')) {
        res.status(429).json({ error: 'Too many requests. Please wait a minute and try again.' });
        return;
      }

      const { messages, language } = req.body as { messages?: unknown; language?: unknown };
      const sanitizedMessages = sanitizeChatMessages(messages);

      if (sanitizedMessages.length === 0) {
        res.status(400).json({ error: 'Please enter a message to continue.' });
        return;
      }

      const lastUserMessage = [...sanitizedMessages]
        .reverse()
        .find((msg) => msg.role === 'user');
      if (lastUserMessage) {
        const piiCheck = detectSensitivePii(lastUserMessage.text);
        if (piiCheck.hasPii) {
          res.status(400).json({ error: PII_BLOCK_ERROR });
          return;
        }
      }

      const ai = getAiClient();
      const firstUserIdx = sanitizedMessages.findIndex((msg) => msg.role === 'user');
      const normalizedMessages =
        firstUserIdx > 0 ? sanitizedMessages.slice(firstUserIdx) : sanitizedMessages;

      const interactionInput = normalizedMessages.map((msg) =>
        msg.role === 'assistant'
          ? {
              type: 'model_output' as const,
              content: [{ type: 'text' as const, text: msg.text }],
            }
          : {
              type: 'user_input' as const,
              content: [{ type: 'text' as const, text: msg.text }],
            }
      );

      const interaction = await ai.interactions.create({
        model: MODEL_NAME,
        input: interactionInput,
        system_instruction:
          COMMUNITY_NAVIGATOR_SYSTEM_INSTRUCTION + buildLanguageInstruction(language),
        tools: [{ type: 'google_search' }],
        generation_config: INTERACTION_GENERATION_CONFIG,
        store: false,
      });

      const { text: reply, sources } = extractInteractionOutput(
        interaction as unknown as {
          output_text?: string;
          steps?: Array<Record<string, unknown>>;
        }
      );
      if (!reply) {
        res.status(502).json({ error: 'No response was returned by the Community Housing Navigator.' });
        return;
      }

      res.json({ reply, sources });
    } catch (err) {
      const { status, message } = parseApiError(
        err,
        'Unable to reach the Community Housing Navigator right now.'
      );
      res.status(status).json({ error: message });
    }
  });

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server started on port ${PORT}.`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
