import React, { useEffect, useState } from 'react';
import { AlertCircle, ExternalLink, RotateCcw, Send } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  ChatMessage,
  GroundedSource,
  NAVIGATOR_PHASES,
  detectExtendedPii,
  inferNavigatorPhase,
  sanitizeGroundedSources,
} from '../utils/navigatorLogic';
import { LinkedText } from './LinkedText';

const QUICK_REPLIES = [
  'We have a safe place to sleep tonight',
  'Unhoused in Santa Clara County tonight',
  'In East Palo Alto or need mobile showers',
  'Jump to Phase 4: HCV and PBV list order',
];

interface CommunityNavigatorChatProps {
  strictPiiGuard?: boolean;
}

export function CommunityNavigatorChat({
  strictPiiGuard = true,
}: CommunityNavigatorChatProps) {
  const { language, t } = useLanguage();
  const { assistant } = t;

  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', text: assistant.initialNavigatorGreeting },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [piiWarning, setPiiWarning] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [failedMessages, setFailedMessages] = useState<ChatMessage[] | null>(null);

  useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0].role === 'assistant'
        ? [{ role: 'assistant', text: assistant.initialNavigatorGreeting }]
        : prev
    );
  }, [assistant.initialNavigatorGreeting]);

  const activePhase = inferNavigatorPhase(messages);

  const sendToNavigator = async (nextConversation: ChatMessage[], clearInput = false) => {
    if (isLoading) return;

    setErrorMessage(null);
    setFailedMessages(null);
    setPiiWarning(null);
    setMessages(nextConversation);
    if (clearInput) {
      setInput('');
    }
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextConversation, language }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        sources?: GroundedSource[];
        error?: string;
      };

      if (!response.ok || !data.reply) {
        throw new Error(data.error || 'Unable to reach the Community Housing Navigator right now.');
      }

      const sources = sanitizeGroundedSources(data.sources);
      setMessages([
        ...nextConversation,
        {
          role: 'assistant',
          text: data.reply,
          ...(sources.length > 0 ? { sources } : {}),
        },
      ]);
    } catch (err) {
      setFailedMessages(nextConversation);
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Unable to reach the Community Housing Navigator right now.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmitText = (rawText: string, clearInput = false) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const piiCheck = detectExtendedPii(trimmed, strictPiiGuard);
    if (piiCheck.hasPii) {
      setPiiWarning(
        `Privacy block: Please delete the ${piiCheck.reasons.join(' and ')} before sending. Enter sensitive details only on the official portal.scchousingauthority.org website.`
      );
      return;
    }

    const nextConversation: ChatMessage[] = [
      ...messages,
      { role: 'user', text: trimmed },
    ];
    void sendToNavigator(nextConversation, clearInput);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSubmitText(input, true);
  };

  const handleReset = () => {
    setMessages([{ role: 'assistant', text: assistant.initialNavigatorGreeting }]);
    setInput('');
    setPiiWarning(null);
    setErrorMessage(null);
    setFailedMessages(null);
  };

  return (
    <div className="space-y-4">
      {/* 5-Phase Sequential Indicator */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-semibold text-[#334155] tabular-nums">
            {assistant.phaseLabel} {activePhase} {assistant.ofWord} 5 ·{' '}
            {NAVIGATOR_PHASES[activePhase - 1]?.title}
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 min-h-[34px] px-2.5 py-1 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-semibold text-[#334155] hover:text-[#0F172A] hover:bg-[#E2E8F0]/60 transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{assistant.resetBtn}</span>
          </button>
        </div>

        <ol
          className="flex overflow-x-auto sm:grid sm:grid-cols-5 gap-2 pb-1 no-scrollbar snap-x"
          aria-label="5-phase housing navigator progress"
        >
          {NAVIGATOR_PHASES.map((item) => {
            const isActive = item.phase === activePhase;
            const isPast = item.phase < activePhase;
            return (
              <li key={item.phase} className="min-w-[92px] sm:min-w-0 shrink-0 snap-start">
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() =>
                    handleSubmitText(`Please jump to Phase ${item.phase}: ${item.title}.`)
                  }
                  aria-current={isActive ? 'step' : undefined}
                  title={`Jump to Phase ${item.phase}: ${item.title}`}
                  className={`w-full text-left px-2.5 py-2 rounded-lg border transition-colors min-h-[44px] ${
                    isActive
                      ? 'bg-[#0F766E] border-[#0F766E] text-white'
                      : isPast
                        ? 'bg-[#F0FDFA] border-[#99F6E4] text-[#0F766E]'
                        : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#475569] hover:border-[#0F766E]'
                  }`}
                >
                  <span className="block font-mono text-[10px] font-semibold tabular-nums">
                    0{item.phase}
                  </span>
                  <span className="block text-[11px] font-semibold whitespace-nowrap overflow-hidden text-ellipsis">
                    {item.shortTitle}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Conversation History */}
      <div
        className="space-y-3 max-h-[52dvh] sm:max-h-80 overflow-y-auto pr-1"
        aria-live="polite"
        data-testid="navigator-chat-log"
      >
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`p-3.5 rounded-xl text-sm leading-relaxed whitespace-pre-line ${
              msg.role === 'user'
                ? 'bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A] font-medium'
                : 'bg-[#F0FDF4] border border-[#BBF7D0] text-[#14532D]'
            }`}
          >
            <span className="block text-[11px] font-semibold uppercase tracking-wide mb-1 opacity-75">
              {msg.role === 'user' ? 'You' : 'Community Housing Navigator'}
            </span>
            {msg.role === 'assistant' ? <LinkedText tone="green" text={msg.text} /> : msg.text}
            {msg.role === 'assistant' && msg.sources && msg.sources.length > 0 && (
              <div className="mt-2.5 pt-2 border-t border-[#BBF7D0]/80 space-y-1">
                <span className="block text-[11px] font-semibold text-[#166534]">
                  Verified web sources
                </span>
                <ul className="space-y-1">
                  {msg.sources.map((src) => (
                    <li key={src.url} className="text-xs leading-snug">
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#0F766E] hover:text-[#115E59] underline underline-offset-2 break-all"
                      >
                        <span>{src.title}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-medium text-[#475569]">
            Reviewing next guidance step...
          </div>
        )}
      </div>

      {/* Quick Starter Replies on Initial Turn */}
      {messages.length === 1 && (
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-[#475569]">{assistant.quickRepliesLabel}</p>
          <div className="flex flex-wrap gap-2">
            {QUICK_REPLIES.map((reply) => (
              <button
                key={reply}
                type="button"
                disabled={isLoading}
                onClick={() => handleSubmitText(reply)}
                className="text-left text-xs font-medium px-3 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#0F766E] hover:text-[#0F172A] transition-colors min-h-[44px]"
              >
                {reply}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* PII Warning */}
      {piiWarning && (
        <div
          role="alert"
          className="p-3.5 rounded-xl bg-[#FFFBEB] border border-[#FCD34D] text-xs text-[#78350F] flex items-start gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#B45309]" aria-hidden="true" />
          <span className="min-w-0 break-words">
            <LinkedText tone="amber" text={piiWarning} />
          </span>
        </div>
      )}

      {/* Error State */}
      {errorMessage && (
        <div
          role="alert"
          className="p-3.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#991B1B] flex flex-wrap items-start justify-between gap-2"
        >
          <div className="flex items-start gap-2 flex-1 min-w-0">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span className="break-words">{errorMessage}</span>
          </div>
          {failedMessages && (
            <button
              type="button"
              disabled={isLoading}
              onClick={() => void sendToNavigator(failedMessages)}
              className="text-xs font-semibold underline hover:text-[#7F1D1D] shrink-0 min-h-[36px] px-1"
            >
              Retry
            </button>
          )}
        </div>
      )}

      {/* Input Form */}
      <form onSubmit={handleFormSubmit} className="space-y-2 pt-1">
        <label
          htmlFor="community-navigator-input"
          className="block text-xs font-semibold text-[#0F172A]"
        >
          {assistant.replyInputLabel}
        </label>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            id="community-navigator-input"
            type="text"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              if (piiWarning) setPiiWarning(null);
            }}
            placeholder={assistant.replyPlaceholder}
            className="flex-1 min-h-[44px] px-3.5 py-2 text-base sm:text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#0F172A] focus:outline-none focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/20"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-[#0F766E] text-white text-sm font-semibold hover:bg-[#115E59] disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>{isLoading ? assistant.sendingBtn : assistant.sendBtn}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
