import {
  ArrowRight,
  Bot,
  Car,
  Clock,
  Compass,
  CornerDownLeft,
  LifeBuoy,
  MessageSquare,
  PhoneCall,
  Send,
  Sparkles,
  User,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Button from '../components/ui/Button';
import { useLanguage } from '../context/LanguageContext';
import { assistantService } from '../services/assistantService';

const SUGGESTIONS = [
  'Is Galle Fort wheelchair accessible?',
  'What is the fair tuk-tuk rate from Colombo to Mount Lavinia?',
  'What are the emergency numbers in Sri Lanka?',
  'Best time to visit Sigiriya Museum & gardens?',
  'Where can I rent an electric cart or wheelchair?',
];

export default function AssistantPage() {
  const { t, language } = useLanguage();
  const [searchParams] = useSearchParams();
  const initialTopic = searchParams.get('topic');

  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text:
        language === 'si'
          ? 'ආයුබෝවන්! මම CeylonCompass AI සංචාරක සහායකයා. ශ්‍රී ලංකාවේ ස්ථාන, ගාස්තු, ප්‍රවේශ්‍යතා තොරතුරු සහ ගමන් මාර්ග ගැන ඕනෑම දෙයක් මගෙන් අහන්න.'
          : 'Ayubowan! I am CeylonCompass AI Assistant. Ask me anything about Sri Lankan destinations, wheelchair accessibility, fair tuk-tuk fares, or travel safety.',
      time: 'Just now',
    },
  ]);

  const [input, setInput] = useState(
    initialTopic ? `Tell me about accessibility and tips for visiting ${initialTopic}` : ''
  );
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSendMessage = async (customText = null) => {
    const textToSend = customText || input;
    if (!textToSend.trim() || loading) return;

    const userMessage = {
      role: 'user',
      text: textToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!customText) setInput('');
    setLoading(true);

    try {
      const history = messages.map((m) => ({
        role: m.role,
        text: m.text,
      }));

      const reply = await assistantService.sendChatMessage({
        message: textToSend,
        language,
        conversationHistory: history,
      });

      const assistantMessage = {
        role: 'assistant',
        text: reply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      console.error('Chat error:', err);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'Sorry, I encountered an error connecting to the AI service. In the meantime, you can check our verified Emergency Hotlines (1912 for Tourist Police, 1990 for Ambulance) and Fair Fare Checker on the Accessibility page.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-sand-50 min-h-[85vh] pb-16">
      {/* Header Band */}
      <section className="border-b border-sand-200/80 bg-sand-100/60">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-tropical-700">
            <Sparkles className="h-4 w-4" />
            <span>Smart Travel Companion</span>
          </div>
          <h1 className="mt-1 font-display text-2xl font-semibold text-ocean-950 sm:text-3xl">
            AI Travel & Inclusive Tourism Assistant
          </h1>
          <p className="mt-1.5 text-sm text-ocean-900/75">
            Real-time verified guidance on Sri Lanka attractions, mobility facilities, anti-scam fares, and local phrases.
          </p>
        </div>
      </section>

      {/* Main Container */}
      <section className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Chat Window Column */}
          <div className="flex flex-col rounded-3xl border border-sand-200 bg-white shadow-[var(--shadow-card)] lg:col-span-8 overflow-hidden h-[620px]">
            {/* Chat Messages Log */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex items-start gap-3 ${
                    msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                  }`}
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                      msg.role === 'user'
                        ? 'bg-tropical-600 text-white'
                        : 'bg-ocean-900 text-sand-50'
                    }`}
                  >
                    {msg.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                  </div>

                  <div
                    className={`max-w-[80%] rounded-2xl p-4 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-ocean-900 text-sand-50 rounded-tr-xs'
                        : 'bg-sand-100/80 text-ocean-950 rounded-tl-xs border border-sand-200/80'
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.text}</p>
                    <span
                      className={`block text-[10px] mt-1.5 ${
                        msg.role === 'user' ? 'text-sand-200/60 text-right' : 'text-ocean-900/50'
                      }`}
                    >
                      {msg.time}
                    </span>
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-ocean-900 text-sand-50">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="rounded-2xl bg-sand-100/80 p-4 rounded-tl-xs border border-sand-200/80">
                    <span className="flex items-center gap-1.5 text-xs text-ocean-900/70 font-medium">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-tropical-600" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-tropical-600 [animation-delay:0.2s]" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-tropical-600 [animation-delay:0.4s]" />
                      <span className="ml-2">CeylonCompass AI is thinking...</span>
                    </span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestions Chips */}
            <div className="border-t border-sand-100 bg-sand-50/60 px-4 py-2.5 overflow-x-auto whitespace-nowrap">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold text-ocean-900/60 uppercase">
                  Suggestions:
                </span>
                {SUGGESTIONS.map((sug, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSendMessage(sug)}
                    className="inline-block rounded-full border border-sand-200 bg-white px-3 py-1 text-xs text-ocean-900 hover:border-tropical-400 hover:text-tropical-700 transition-colors cursor-pointer"
                  >
                    {sug}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Bar */}
            <div className="border-t border-sand-200 bg-white p-3.5 sm:p-4">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about wheelchair access, fair prices, or attractions..."
                  className="flex-1 rounded-xl border border-sand-200 bg-sand-50 px-4 py-2.5 text-sm text-ocean-950 placeholder:text-ocean-900/40 focus:border-tropical-600 focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tropical-600 text-white hover:bg-tropical-700 disabled:opacity-40 transition-colors cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>

          {/* Quick Tools Sidebar */}
          <div className="space-y-4 lg:col-span-4">
            <div className="rounded-3xl border border-sand-200 bg-white p-6 shadow-[var(--shadow-card)]">
              <h3 className="font-display text-lg font-semibold text-ocean-950">
                Connected Smart Tools
              </h3>
              <p className="mt-1 text-xs text-ocean-900/70">
                Use our automated tools for direct calculations and instant offline support.
              </p>

              <div className="mt-4 space-y-3">
                <Link
                  to="/accessibility"
                  className="flex items-center justify-between rounded-2xl border border-sand-200 bg-sand-50 p-3.5 hover:border-tropical-300 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-tropical-100 text-tropical-700">
                      <Car className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-ocean-950">Anti-Scam Fare Checker</p>
                      <p className="text-[11px] text-ocean-900/60">Verify Tuk-Tuk rates</p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-ocean-600" />
                </Link>

                <Link
                  to="/trip-planner"
                  className="flex items-center justify-between rounded-2xl border border-sand-200 bg-sand-50 p-3.5 hover:border-tropical-300 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ocean-100 text-ocean-800">
                      <Sparkles className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-ocean-950">AI Trip Planner</p>
                      <p className="text-[11px] text-ocean-900/60">Custom budget itineraries</p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-ocean-600" />
                </Link>

                <Link
                  to="/map"
                  className="flex items-center justify-between rounded-2xl border border-sand-200 bg-sand-50 p-3.5 hover:border-tropical-300 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cinnamon-100 text-cinnamon-700">
                      <Compass className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-ocean-950">Interactive Map</p>
                      <p className="text-[11px] text-ocean-900/60">View pins & facilities</p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-ocean-600" />
                </Link>
              </div>
            </div>

            {/* Quick Emergency Box */}
            <div className="rounded-3xl border border-cinnamon-200 bg-cinnamon-50/70 p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cinnamon-700">
                <PhoneCall className="h-3.5 w-3.5" />
                <span>24/7 Hotlines</span>
              </div>
              <div className="mt-3 space-y-2 text-xs">
                <div className="flex justify-between items-center bg-white p-2.5 rounded-xl border border-cinnamon-200">
                  <span className="font-medium text-ocean-950">Tourist Police</span>
                  <a href="tel:1912" className="font-bold text-cinnamon-600 underline">1912</a>
                </div>
                <div className="flex justify-between items-center bg-white p-2.5 rounded-xl border border-cinnamon-200">
                  <span className="font-medium text-ocean-950">Free Ambulance</span>
                  <a href="tel:1990" className="font-bold text-tropical-700 underline">1990</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
