import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import {
  detectSensitivePii,
  sanitizeChatMessages,
} from './src/utils/navigatorLogic.ts';
import {
  parseStepGuideResponse,
  sanitizeStepHistory,
} from './src/utils/stepGuideLogic.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const SYSTEM_INSTRUCTION = `You are the 1Step2Home Housing Pathway Assistant supporting guests and WeHOPE case managers in Santa Clara and San Mateo counties.
Follow these strict rules:
1. Privacy First (Zero PII): Never ask for or repeat real client names, Social Security numbers, birth dates, or HMIS IDs. If a user shares sensitive info, remind them to enter it only inside the official portal.scchousingauthority.org.
2. Core Pathway Facts:
   - Temporary shelter or safe parking (such as WeHOPE East Palo Alto, Coast House, Berryessa Safe RV Parking) stabilizes guests, but does NOT automatically put them on permanent housing lists.
   - Permanent housing starts with a Coordinated Entry (VI-SPDAT / HMIS) assessment AND active enrollment in SCCHA RentCafé (portal.scchousingauthority.org).
   - SCCHA selects Section 8 / Housing Choice Voucher (HCV) applicants by random computer lottery, not a numbered first-come waitlist.
   - On RentCafé, select "I do NOT have a registration code" to create a new account, register for HCV first, then also unlock Project-Based Vouchers (PBV), Local 5-Year Live/Work Preference, and targeted programs (Mainstream for ages 18-61 with disability, HUD-VASH for Veterans, FUP/FYI for foster youth 18-24).
   - Renew RentCafé interest every 6 to 12 months and report changes within 15 business days once leased.
   - Partner lanes: WeHOPE handles temporary placement and navigation; SCCHA issues ongoing rental subsidies; HomeFirst and move-in partners assist with security deposits once matched to a unit.
   - Scam Shield: Official services, Coordinated Entry, and SCCHA RentCafé interest lists are 100% free. Only trust scchousingauthority.org links.
3. Tone: Clear, encouraging, trauma-informed, plain English, concise bullet points when helpful. Do not invent phone numbers or deadlines not grounded in standard Santa Clara / San Mateo county guidance (WeHOPE EPA: 650-330-8000, WeHOPE SJ: 408-402-2402, SCCHA: 408-275-8770, HomeFirst: 408-539-2100).`;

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

const STEP_GUIDE_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    stepNumber: { type: Type.INTEGER },
    totalEstimatedSteps: { type: Type.INTEGER },
    instruction: { type: Type.STRING },
    actionButtonLabel: {
      type: Type.STRING,
      description: "e.g., 'Done, Next Step' or 'Finish'",
    },
    isCompleted: { type: Type.BOOLEAN },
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

interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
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

function parseApiError(err: unknown, fallbackMessage: string): { status: number; message: string } {
  let message = err instanceof Error ? err.message : fallbackMessage;
  let status = message.includes('GEMINI_API_KEY') ? 503 : 500;

  try {
    const parsed = JSON.parse(message) as {
      error?: { code?: number; message?: string; status?: string };
    };
    if (parsed?.error?.message) {
      message = parsed.error.message;
    }
    if (typeof parsed?.error?.code === 'number' && parsed.error.code >= 400) {
      status = parsed.error.code;
    }
  } catch {
    // Keep plain-text error message if not JSON
  }

  return { status, message };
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

      const { message, history } = req.body as {
        message?: unknown;
        history?: unknown;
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

      const chat = ai.chats.create({
        model: 'gemini-4-hydrogen',
        history: sanitizedHistory.map((turn) => ({
          role: turn.role,
          parts: [{ text: turn.text }],
        })),
        config: {
          systemInstruction: STEP_GUIDE_SYSTEM_INSTRUCTION,
          responseMimeType: 'application/json',
          responseSchema: STEP_GUIDE_RESPONSE_SCHEMA,
        },
      });

      const response = await chat.sendMessage({ message: trimmedMessage });
      const rawText = response.text?.trim();
      if (!rawText) {
        res.status(502).json({ error: 'No step response was returned by the guide.' });
        return;
      }

      const step = parseStepGuideResponse(rawText);
      res.json({ step, rawText });
    } catch (err) {
      const { status, message } = parseApiError(err, 'Unable to reach the step-by-step guide.');
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/advocate-assistant', async (req, res) => {
    try {
      if (isRateLimited(req.ip || 'unknown')) {
        res.status(429).json({ error: 'Too many requests. Please wait a minute and try again.' });
        return;
      }

      const { question, history } = req.body as {
        question?: unknown;
        history?: ChatTurn[];
      };

      if (typeof question !== 'string' || !question.trim()) {
        res.status(400).json({ error: 'Please enter a housing pathway question.' });
        return;
      }

      const trimmedQuestion = question.trim().slice(0, 1500);
      if (detectSensitivePii(trimmedQuestion).hasPii) {
        res.status(400).json({ error: PII_BLOCK_ERROR });
        return;
      }

      const ai = getAiClient();

      const recentTurns = Array.isArray(history)
        ? history
            .filter(
              (turn): turn is ChatTurn =>
                Boolean(turn) &&
                (turn.role === 'user' || turn.role === 'assistant') &&
                typeof turn.text === 'string' &&
                turn.text.trim().length > 0
            )
            .slice(-6)
        : [];

      const conversationPrompt =
        recentTurns.length > 0
          ? `${recentTurns
              .map((t) => `${t.role === 'user' ? 'User' : 'Assistant'}: ${t.text.trim()}`)
              .join('\n')}\nUser: ${trimmedQuestion}`
          : trimmedQuestion;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: conversationPrompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });

      const answer = response.text?.trim();
      if (!answer) {
        res.status(502).json({ error: 'No response was returned by the assistant.' });
        return;
      }

      res.json({ answer });
    } catch (err) {
      const { status, message } = parseApiError(
        err,
        'Unable to reach the housing pathway assistant.'
      );
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/chat', async (req, res) => {
    try {
      if (isRateLimited(req.ip || 'unknown')) {
        res.status(429).json({ error: 'Too many requests. Please wait a minute and try again.' });
        return;
      }

      const { messages } = req.body as { messages?: unknown };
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
      const formattedContents = sanitizedMessages.map((msg) => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.text }],
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: formattedContents,
        config: {
          systemInstruction: COMMUNITY_NAVIGATOR_SYSTEM_INSTRUCTION,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        res.status(502).json({ error: 'No response was returned by the Community Housing Navigator.' });
        return;
      }

      res.json({ reply });
    } catch (err) {
      const { status, message } = parseApiError(
        err,
        'Unable to reach the Community Housing Navigator right now.'
      );
      res.status(status).json({ error: message });
    }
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
