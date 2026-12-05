import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot,
  Send,
  Sparkles,
  RotateCcw,
  Volume2,
  VolumeX,
  ArrowUpRight,
  Check,
  Copy,
  ChevronDown,
  Cpu,
} from 'lucide-react';
import { generateChatResponse, INITIAL_SUGGESTIONS } from '../../utils/chatEngine';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  badge?: string;
  suggestions?: string[];
  timestamp: string;
  isStreaming?: boolean;
}

// Simple synthesized audio feedback using Web Audio API
const playChime = (type: 'send' | 'receive' | 'open', soundEnabled: boolean) => {
  if (!soundEnabled || typeof window === 'undefined') return;
  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    if (type === 'send') {
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.1);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.1);
    } else if (type === 'receive') {
      osc.frequency.setValueAtTime(587.33, now); // D5
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.15); // A5
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.2);
    } else if (type === 'open') {
      osc.frequency.setValueAtTime(350, now);
      osc.frequency.exponentialRampToValueAtTime(700, now + 0.18);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.2);
    }
  } catch {
    // AudioContext blocked or not supported - silently ignore
  }
};

export const ResumeChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-msg',
      sender: 'ai',
      badge: 'AI Resume Assistant',
      text: "Hello! 👋 I'm **Maviya's AI Resume Assistant**.\n\nAsk me anything about Maviya's **AI/RAG projects**, **LangGraph multi-agent systems**, **internships at Birbals & Psyber**, **9.5 CGPA academics**, or **technical skills**!",
      suggestions: INITIAL_SUGGESTIONS.slice(0, 4),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setHasUnread(false);
      setTimeout(() => inputRef.current?.focus(), 250);
    }
  }, [isOpen, messages]);

  // Handle Copy text to clipboard
  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Clear chat history
  const handleClearChat = () => {
    setMessages([
      {
        id: `reset-${Date.now()}`,
        sender: 'ai',
        badge: 'Session Reset',
        text: 'Chat history cleared. What else would you like to know about Maviya?',
        suggestions: INITIAL_SUGGESTIONS.slice(0, 4),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  // Send message
  const handleSendMessage = (textToSend?: string) => {
    const query = (textToSend || inputValue).trim();
    if (!query) return;

    playChime('send', soundEnabled);

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI thinking and response generation
    setTimeout(() => {
      const response = generateChatResponse(query);
      const aiMessageId = `ai-${Date.now()}`;

      setIsTyping(false);
      playChime('receive', soundEnabled);

      setMessages((prev) => [
        ...prev,
        {
          id: aiMessageId,
          sender: 'ai',
          text: response.text,
          badge: response.badge,
          suggestions: response.suggestions,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }, 450);
  };

  // Helper to parse simple markdown to react elements
  const renderFormattedText = (text: string) => {
    const lines = text.split('\n');

    return lines.map((line, lineIdx) => {
      // Heading level 3 ###
      if (line.startsWith('### ')) {
        return (
          <h4
            key={lineIdx}
            className="text-[#111111] font-bold text-sm tracking-wide mt-2 mb-1.5 flex items-center gap-1.5 font-editorial"
          >
            {renderInlineStyles(line.replace('### ', ''))}
          </h4>
        );
      }

      // Bullet points
      if (line.startsWith('• ') || line.startsWith('- ')) {
        const content = line.substring(2);
        return (
          <div key={lineIdx} className="flex items-start gap-2 my-1 text-xs/relaxed text-[#2B2B2B]">
            <span className="text-[#FF3B1D] font-bold mt-0.5">•</span>
            <div>{renderInlineStyles(content)}</div>
          </div>
        );
      }

      // Numbered items (1. , 2. )
      const numberedMatch = line.match(/^(\d+)\.\s(.*)/);
      if (numberedMatch) {
        return (
          <div key={lineIdx} className="flex items-start gap-2 my-1.5 text-xs/relaxed text-[#2B2B2B]">
            <span className="text-[#FF3B1D] font-mono-code text-[11px] font-bold mt-0.5">
              {numberedMatch[1]}.
            </span>
            <div>{renderInlineStyles(numberedMatch[2])}</div>
          </div>
        );
      }

      if (line.trim() === '') {
        return <div key={lineIdx} className="h-1.5" />;
      }

      return (
        <p key={lineIdx} className="text-xs/relaxed text-[#2B2B2B] my-0.5">
          {renderInlineStyles(line)}
        </p>
      );
    });
  };

  // Inline markdown formatter for bold, code blocks, links
  const renderInlineStyles = (content: string) => {
    // Regex for markdown links [text](url)
    const parts = content.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`)/g);

    return parts.map((part, idx) => {
      // Link [text](url)
      const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        return (
          <a
            key={idx}
            href={linkMatch[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-[#FF3B1D] hover:text-[#E02E12] font-semibold underline underline-offset-2 decoration-[#FF3B1D]/40 hover:decoration-[#FF3B1D] transition-colors"
          >
            {linkMatch[1]}
            <ArrowUpRight size={11} className="inline opacity-80" />
          </a>
        );
      }

      // Bold **text**
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={idx} className="font-bold text-[#111111]">
            {part.slice(2, -2)}
          </strong>
        );
      }

      // Inline code `code`
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <span
            key={idx}
            className="bg-neutral-100 text-[#111111] font-mono-code text-[10.5px] px-1.5 py-0.5 rounded border border-neutral-200 font-semibold"
          >
            {part.slice(1, -1)}
          </span>
        );
      }

      return part;
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans antialiased">
      {/* Floating White Glass Launcher Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            className="flex items-center gap-3"
          >
            {/* Tooltip Badge */}
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              onClick={() => {
                playChime('open', soundEnabled);
                setIsOpen(true);
              }}
              className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full cursor-pointer
                         backdrop-blur-xl bg-white/85 text-[#111111] text-xs font-semibold 
                         border border-neutral-200/90 shadow-[0_10px_30px_rgba(0,0,0,0.08),0_0_15px_rgba(255,59,29,0.12)]
                         hover:border-[#FF3B1D]/40 hover:bg-white transition-all duration-300 group"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF3B1D] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF3B1D]"></span>
              </span>
              <span className="text-[#333333] group-hover:text-[#111111] transition-colors">
                Ask AI about Maviya's resume
              </span>
              <Sparkles size={12} className="text-[#FF3B1D] animate-pulse" />
            </motion.div>

            {/* Main Trigger Pill / Orb in White Glass */}
            <button
              onClick={() => {
                playChime('open', soundEnabled);
                setIsOpen(true);
              }}
              aria-label="Open AI Resume Assistant"
              className="relative p-3.5 sm:p-4 rounded-full cursor-pointer
                         backdrop-blur-2xl bg-white/90 text-[#111111]
                         border border-neutral-200/90 shadow-[0_15px_35px_rgba(0,0,0,0.12),0_0_20px_rgba(255,59,29,0.15)]
                         hover:scale-105 active:scale-95 transition-all duration-300 group hover:border-[#FF3B1D]/50"
            >
              <div className="absolute inset-0 rounded-full bg-[#FF3B1D]/10 blur-md group-hover:blur-lg transition-all" />

              <div className="relative flex items-center justify-center">
                <Bot
                  size={24}
                  className="text-[#111111] group-hover:text-[#FF3B1D] group-hover:rotate-12 transition-all duration-300"
                />
                {hasUnread && (
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF3B1D] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-[#FF3B1D] border-2 border-white"></span>
                  </span>
                )}
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main White Glass Chatbot Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.92 }}
            transition={{ type: 'spring', damping: 28, stiffness: 350 }}
            className="w-[92vw] sm:w-[420px] h-[580px] max-h-[85vh] flex flex-col rounded-3xl overflow-hidden
                       backdrop-blur-2xl bg-white/85 text-[#111111] 
                       border border-white/80 
                       shadow-[0_25px_60px_rgba(0,0,0,0.15),0_0_0_1px_rgba(255,255,255,0.9),0_10px_30px_rgba(0,0,0,0.06)]"
          >
            {/* Ambient Warm Refractions */}
            <div className="absolute top-0 left-0 right-0 h-36 bg-gradient-to-b from-[#FF3B1D]/[0.06] to-transparent pointer-events-none" />
            <div className="absolute -bottom-10 -right-10 w-44 h-44 bg-[#FF3B1D]/[0.04] rounded-full blur-2xl pointer-events-none" />

            {/* Header */}
            <div className="relative px-5 py-4 border-b border-black/[0.06] flex items-center justify-between backdrop-blur-md bg-white/40">
              <div className="flex items-center gap-3">
                <div className="relative flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#FF3B1D]/15 to-[#FF3B1D]/5 border border-[#FF3B1D]/20 shadow-inner">
                  <Cpu size={20} className="text-[#FF3B1D]" />
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#FF3B1D] ring-2 ring-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm tracking-tight text-[#111111] font-editorial">
                      MAVIYA AI COPILOT
                    </h3>
                    <span className="text-[10px] uppercase font-mono-code font-bold px-1.5 py-0.5 rounded bg-[#FF3B1D]/10 text-[#FF3B1D] border border-[#FF3B1D]/20">
                      RAG v2.4
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-500 font-mono-code flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF3B1D] animate-pulse" />
                    Live Resume Knowledge Base
                  </p>
                </div>
              </div>

              {/* Header Action Controls */}
              <div className="flex items-center gap-1">
                {/* Sound Toggle */}
                <button
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  title={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
                  className="p-1.5 rounded-lg text-neutral-500 hover:text-[#111111] hover:bg-black/5 transition-colors"
                >
                  {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
                </button>

                {/* Reset / Clear Chat */}
                <button
                  onClick={handleClearChat}
                  title="Clear conversation"
                  className="p-1.5 rounded-lg text-neutral-500 hover:text-[#111111] hover:bg-black/5 transition-colors"
                >
                  <RotateCcw size={15} />
                </button>

                {/* Minimize / Close */}
                <button
                  onClick={() => setIsOpen(false)}
                  title="Close chatbot"
                  className="p-1.5 rounded-lg text-neutral-500 hover:text-[#111111] hover:bg-black/5 transition-colors"
                >
                  <ChevronDown size={18} />
                </button>
              </div>
            </div>

            {/* Chat Messages Pane (with data-lenis-prevent to isolate scrolling from Lenis smooth scroll) */}
            <div
              data-lenis-prevent="true"
              className="relative flex-1 overflow-y-auto p-4 space-y-4 text-sm scroll-smooth"
              style={{
                scrollbarWidth: 'thin',
                scrollbarColor: 'rgba(0,0,0,0.15) transparent',
              }}
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  {/* Badge */}
                  {msg.badge && (
                    <span className="mb-1.5 text-[10px] font-mono-code tracking-wider font-bold px-2 py-0.5 rounded-full bg-[#FF3B1D]/10 text-[#FF3B1D] border border-[#FF3B1D]/20 flex items-center gap-1">
                      <Sparkles size={10} />
                      {msg.badge}
                    </span>
                  )}

                  {/* Message Bubble */}
                  <div
                    className={`relative max-w-[88%] rounded-2xl p-3.5 group shadow-sm transition-all ${
                      msg.sender === 'user'
                        ? 'bg-[#FF3B1D] text-white rounded-br-xs border border-[#FF3B1D] shadow-[0_4px_14px_rgba(255,59,29,0.3)]'
                        : 'backdrop-blur-xl bg-white/90 text-[#111111] rounded-bl-xs border border-black/[0.08] shadow-[0_4px_20px_rgba(0,0,0,0.04)]'
                    }`}
                  >
                    {/* Copy Button for AI messages */}
                    {msg.sender === 'ai' && (
                      <button
                        onClick={() => handleCopy(msg.id, msg.text)}
                        title="Copy message"
                        className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 p-1 rounded bg-black/5 hover:bg-black/10 text-neutral-600 hover:text-black transition-opacity"
                      >
                        {copiedId === msg.id ? (
                          <Check size={12} className="text-emerald-600" />
                        ) : (
                          <Copy size={12} />
                        )}
                      </button>
                    )}

                    {/* Formatted Content */}
                    <div className="leading-relaxed">
                      {msg.sender === 'user' ? (
                        <p className="text-xs font-medium text-white">{msg.text}</p>
                      ) : (
                        renderFormattedText(msg.text)
                      )}
                    </div>

                    {/* Timestamp */}
                    <div className="mt-1.5 flex justify-end">
                      <span
                        className={`text-[9.5px] font-mono-code ${
                          msg.sender === 'user' ? 'text-white/80' : 'text-neutral-400'
                        }`}
                      >
                        {msg.timestamp}
                      </span>
                    </div>
                  </div>

                  {/* Follow-up Suggestion Chips */}
                  {msg.suggestions && msg.suggestions.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5 max-w-[92%]">
                      {msg.suggestions.map((sug, sIdx) => (
                        <button
                          key={sIdx}
                          onClick={() => handleSendMessage(sug)}
                          className="text-[11px] px-2.5 py-1 rounded-full cursor-pointer
                                     backdrop-blur-md bg-white/90 hover:bg-[#FF3B1D]/10 
                                     text-[#222222] hover:text-[#FF3B1D] 
                                     border border-neutral-200/90 hover:border-[#FF3B1D]/40 
                                     transition-all duration-200 text-left flex items-center gap-1 shadow-xs font-medium"
                        >
                          <span>{sug}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex items-center gap-2 p-3 rounded-2xl bg-white/80 border border-neutral-200/80 w-fit shadow-xs">
                  <div className="flex gap-1">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#FF3B1D] animate-bounce"
                      style={{ animationDelay: '0ms' }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#FF3B1D] animate-bounce"
                      style={{ animationDelay: '150ms' }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#FF3B1D] animate-bounce"
                      style={{ animationDelay: '300ms' }}
                    />
                  </div>
                  <span className="text-[11px] font-mono-code text-neutral-500">
                    Indexing resume knowledge...
                  </span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Footer */}
            <div className="p-3.5 border-t border-black/[0.06] backdrop-blur-md bg-white/40">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="relative flex items-center gap-2"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask anything about Maviya's resume..."
                  className="flex-1 px-4 py-2.5 rounded-2xl 
                             backdrop-blur-xl bg-white/95 text-[#111111] placeholder-neutral-400 
                             text-xs font-normal border border-neutral-200/90 
                             focus:outline-none focus:border-[#FF3B1D] focus:ring-1 focus:ring-[#FF3B1D]/30 
                             transition-all shadow-xs"
                />

                <button
                  type="submit"
                  disabled={!inputValue.trim()}
                  aria-label="Send message"
                  className="p-2.5 rounded-2xl cursor-pointer
                             bg-[#FF3B1D] hover:bg-[#E63215] text-white 
                             border border-[#FF3B1D] disabled:opacity-40 disabled:cursor-not-allowed
                             hover:scale-105 active:scale-95 transition-all shadow-md shadow-[#FF3B1D]/25"
                >
                  <Send size={15} />
                </button>
              </form>

              <div className="mt-2 flex items-center justify-between px-1 text-[10px] text-neutral-400">
                <span className="flex items-center gap-1 font-mono-code">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#FF3B1D]" />
                  Maviya Shaikh Portfolio AI
                </span>
                <span className="opacity-60 font-mono-code">Press Enter ↵ to send</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
