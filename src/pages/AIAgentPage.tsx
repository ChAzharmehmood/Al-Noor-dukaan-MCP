import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { RotateCcw, Send, AlertCircle } from 'lucide-react';
import { IMAGES, type PageRoute } from '../data/catalog';
import { SafeImage } from '../components/SafeImage';

// ============================================================================
// CONFIGURATION: Change this webhook URL to point to your n8n MCP Agent
// ============================================================================
export const AGENT_WEBHOOK_URL =
  'https://azharmehmood6754.app.n8n.cloud/webhook/dukaan-agent';

const REQUEST_TIMEOUT_MS = 30_000;
const SESSION_STORAGE_KEY = 'alnoor_ai_session_id';

const SUGGESTED_QUESTIONS = [
  'Dukaan kitne baje khulti hai?',
  'Badam ka rate kya hai?',
  'Mujhe 2 kg badam order karna hai',
  'Market mein badam ka rate?',
];

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  timestamp: string;
  isError?: boolean;
}

interface AIAgentPageProps {
  initialPrompt?: { id: number; text: string; autoSend: boolean } | null;
  onConsumeInitialPrompt?: () => void;
  onNavigate: (page: PageRoute) => void;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-PK', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

function createSessionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `alnoor-${crypto.randomUUID()}`;
  }
  return `alnoor-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function getOrCreateSessionId(): string {
  try {
    const existing = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (existing) return existing;
    const created = createSessionId();
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, created);
    return created;
  } catch {
    return createSessionId();
  }
}

function resetStoredSessionId(): string {
  const created = createSessionId();
  try {
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, created);
  } catch {
    // Ignore storage errors inside restricted iframes
  }
  return created;
}

function createWelcomeMessage(): ChatMessage {
  return {
    id: `welcome-${Date.now()}`,
    role: 'assistant',
    text:
      'Assalam-o-Alaikum! Welcome to **Al-Noor Dry Fruits House**, Blue Area, Islamabad.\n\n' +
      'Aap mujh se **Roman Urdu** ya **English** mein kuch bhi pooch sakte hain — rates, stock availability, dukaan ki timings, market price comparison, ya seedha apna order book karwa sakte hain.',
    timestamp: formatTime(new Date()),
  };
}

/**
 * Safely renders lightweight formatting (**bold**, line breaks, bullet lines)
 * as pure React elements without dangerouslySetInnerHTML.
 */
function renderFormattedText(text: string): ReactNode {
  const lines = text.split('\n');
  return lines.map((line, lineIdx) => {
    const segments = line.split(/(\*\*[^*]+\*\*)/g);
    const renderedLine = segments.map((part, partIdx) => {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return (
          <strong key={partIdx} className="font-semibold">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <span key={partIdx}>{part}</span>;
    });

    const trimmed = line.trim();
    const isBullet = trimmed.startsWith('- ') || trimmed.startsWith('* ');

    return (
      <span
        key={lineIdx}
        className={`block ${lineIdx > 0 ? (trimmed === '' ? 'h-2.5' : 'mt-1') : ''} ${
          isBullet ? 'pl-2' : ''
        }`}
      >
        {renderedLine}
      </span>
    );
  });
}

function extractWebhookReply(rawText: string): string {
  const trimmed = rawText.trim();
  if (!trimmed) {
    throw new Error('Empty response received from assistant.');
  }
  try {
    const parsed: unknown = JSON.parse(trimmed);
    if (Array.isArray(parsed) && parsed.length > 0 && parsed[0] && typeof parsed[0] === 'object') {
      const first = parsed[0] as Record<string, unknown>;
      if (typeof first.output === 'string' && first.output.trim()) {
        return first.output;
      }
    }
    if (parsed && typeof parsed === 'object') {
      const record = parsed as Record<string, unknown>;
      if (typeof record.output === 'string' && record.output.trim()) {
        return record.output;
      }
      if (typeof record.reply === 'string' && record.reply.trim()) {
        return record.reply;
      }
      if (typeof record.message === 'string' && record.message.trim()) {
        return record.message;
      }
    }
  } catch {
    // Non-JSON plain text reply fallback
    return trimmed;
  }
  return trimmed;
}

export function AIAgentPage({
  initialPrompt,
  onConsumeInitialPrompt,
  onNavigate,
}: AIAgentPageProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [createWelcomeMessage()]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string>(() => getOrCreateSessionId());

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const handledPromptIdRef = useRef<number | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isLoading]);

  useEffect(() => {
    if (!initialPrompt || handledPromptIdRef.current === initialPrompt.id) return;
    handledPromptIdRef.current = initialPrompt.id;
    const { text, autoSend } = initialPrompt;
    onConsumeInitialPrompt?.();

    if (autoSend) {
      void sendMessage(text);
    } else {
      setInput(text);
      window.setTimeout(() => {
        inputRef.current?.focus();
      }, 80);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt, onConsumeInitialPrompt]);

  const sendMessage = async (textToSend: string) => {
    const cleaned = textToSend.trim();
    if (!cleaned || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: cleaned,
      timestamp: formatTime(new Date()),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(AGENT_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chatInput: cleaned,
          sessionId,
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`Server returned HTTP ${response.status}`);
      }

      const rawText = await response.text();
      const outputText = extractWebhookReply(rawText);

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          text: outputText,
          timestamp: formatTime(new Date()),
        },
      ]);
    } catch (error) {
      const isTimeout =
        error instanceof DOMException && error.name === 'AbortError';

      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          isError: true,
          timestamp: formatTime(new Date()),
          text: isTimeout
            ? 'Maaf kijiyega, assistant ko jawab dene mein 30 seconds se zyada waqt lag raha hai. Please thodi der baad dubara koshish karein, ya humein WhatsApp (+92-300-1234567) par rabta karein.'
            : 'Maaf kijiyega, abhi assistant server se rabta nahi ho saka. Please apna internet connection check karein aur dobara message bhejein.',
        },
      ]);
    } finally {
      window.clearTimeout(timeoutId);
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleNewChat = () => {
    const nextSession = resetStoredSessionId();
    setSessionId(nextSession);
    setMessages([createWelcomeMessage()]);
    setInput('');
    inputRef.current?.focus();
  };

  return (
    <section className="chat-heritage-pattern min-h-[calc(100vh-4rem)] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="mx-auto flex max-w-4xl flex-col">
        {/* Page heading */}
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#9F7932] uppercase">
              Roman Urdu & English Support
            </p>
            <h1 className="mt-1 font-serif text-3xl font-semibold text-[#113124] sm:text-4xl">
              Al-Noor AI Assistant
            </h1>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('mcp')}
            className="w-fit cursor-pointer text-xs font-medium text-[#113124] underline decoration-[#B89246] underline-offset-4 transition-colors hover:text-[#1F533E]"
          >
            How this agent uses MCP tools
          </button>
        </div>

        {/* Main Chat Card */}
        <div className="flex h-[680px] max-h-[78vh] min-h-[520px] flex-col overflow-hidden rounded-2xl border border-[#17231D]/12 bg-white shadow-[0_18px_48px_-24px_rgba(17,49,36,0.28)]">
          {/* Assistant Header Bar */}
          <div className="flex items-center justify-between gap-4 border-b border-[#17231D]/10 bg-[#113124] px-5 py-3.5 text-[#FAF7F2]">
            <div className="flex min-w-0 items-center gap-3.5">
              <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#C9A45C]/60 bg-[#FAF7F2]">
                <SafeImage
                  src={IMAGES.agentAvatar}
                  alt="Al-Noor AI robot assistant avatar in deep green and gold"
                  fallbackLabel="AN"
                  className="h-full w-full origin-top-left -translate-x-[46%] -translate-y-[7%] scale-[1.85] object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="truncate font-serif text-xl font-semibold leading-tight">
                  Al-Noor AI Assistant
                </p>
                <p className="truncate text-xs text-[#E8D7B2]">
                  Blue Area Shop Concierge · Live MCP Tools
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleNewChat}
              disabled={isLoading}
              className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-[#FAF7F2]/25 px-3 py-1.5 text-xs font-medium text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2]/10 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>New Chat</span>
            </button>
          </div>

          {/* Messages area */}
          <div
            role="log"
            aria-live="polite"
            aria-label="Conversation with Al-Noor AI Assistant"
            className="flex-1 space-y-5 overflow-y-auto bg-[#FAF7F2]/65 px-4 py-6 sm:px-6"
          >
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex animate-msg-enter items-end gap-2.5 ${
                    isUser ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {!isUser && (
                    <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full border border-[#B89246]/40 bg-[#F2ECE0]">
                      <SafeImage
                        src={IMAGES.agentAvatar}
                        alt="AI robot assistant avatar"
                        fallbackLabel="AN"
                        className="h-full w-full origin-top-left -translate-x-[46%] -translate-y-[7%] scale-[1.85] object-cover"
                      />
                    </div>
                  )}

                  <div
                    className={`flex max-w-[82%] flex-col sm:max-w-[74%] ${
                      isUser ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        isUser
                          ? 'rounded-br-sm bg-[#113124] text-[#FAF7F2]'
                          : msg.isError
                            ? 'rounded-bl-sm border border-[#B45309]/25 bg-[#FEF3C7]/70 text-[#78350F]'
                            : 'rounded-bl-sm border border-[#17231D]/10 bg-white text-[#17231D]'
                      }`}
                    >
                      {msg.isError && (
                        <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#92400E]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Connection Issue</span>
                        </div>
                      )}
                      {renderFormattedText(msg.text)}
                    </div>
                    <span className="mt-1 px-1 text-[11px] tabular-nums text-[#636E66]">
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Typing Indicator */}
            {isLoading && (
              <div className="flex animate-msg-enter items-end gap-2.5">
                <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full border border-[#B89246]/40 bg-[#F2ECE0]">
                  <SafeImage
                    src={IMAGES.agentAvatar}
                    alt="AI robot assistant typing"
                    fallbackLabel="AN"
                    className="h-full w-full origin-top-left -translate-x-[46%] -translate-y-[7%] scale-[1.85] object-cover"
                  />
                </div>
                <div
                  aria-label="Assistant is typing"
                  className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-[#17231D]/10 bg-white px-4 py-3.5"
                >
                  <span className="typing-dot-1 h-2 w-2 rounded-full bg-[#9F7932]" />
                  <span className="typing-dot-2 h-2 w-2 rounded-full bg-[#9F7932]" />
                  <span className="typing-dot-3 h-2 w-2 rounded-full bg-[#9F7932]" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Question Chips */}
          <div className="border-t border-[#17231D]/8 bg-[#FAF7F2] px-4 py-3 sm:px-6">
            <div className="flex flex-wrap items-center gap-2">
              {SUGGESTED_QUESTIONS.map((question) => (
                <button
                  key={question}
                  type="button"
                  disabled={isLoading}
                  onClick={() => void sendMessage(question)}
                  className="cursor-pointer rounded-lg border border-[#B89246]/40 bg-white px-3 py-1.5 text-xs font-medium text-[#113124] transition-colors duration-150 hover:border-[#113124] hover:bg-[#F2ECE0] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>

          {/* Composer */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-3 border-t border-[#17231D]/10 bg-white p-3.5 sm:px-5"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Apna sawal Roman Urdu ya English mein likhein..."
              disabled={isLoading}
              aria-label="Message for Al-Noor AI Assistant"
              className="h-11 flex-1 rounded-lg border border-[#17231D]/15 bg-[#FAF7F2] px-4 text-sm text-[#17231D] placeholder:text-[#636E66] focus:border-[#113124] focus:bg-white focus:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Send message"
              className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-lg bg-[#113124] px-4 text-sm font-medium text-[#FAF7F2] transition-colors duration-200 hover:bg-[#1F533E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89246] disabled:cursor-not-allowed disabled:opacity-45 sm:px-5"
            >
              <span className="hidden sm:inline">Send</span>
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
