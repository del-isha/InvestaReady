import React, { useState } from 'react';
import {
  Bot,
  Send,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Flame,
  ArrowRight,
  Clock,
  Layers,
  ThumbsUp,
  Copy,
  Check,
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  timestamp: string;
  text: string;
  structuredCard?: {
    title: string;
    metrics: { label: string; value: string; trend?: string }[];
    recommendation: string;
    riskScore: 'Low' | 'Moderate' | 'High';
  };
}

export const AIFinancialAdvisorPage: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'assistant',
      timestamp: 'Today at 10:45 AM',
      text: "Hello Alex! I have analyzed your reconciled bank and credit card statements. Your current estimated runway is 29.5 months with a net monthly burn of $84k. What strategic decision or expense question would you like to model?",
    },
    {
      id: 'msg-2',
      sender: 'user',
      timestamp: 'Today at 10:48 AM',
      text: 'What happens to our runway if we hire 4 senior engineers in Q1 and enterprise contract closures slip by 60 days?',
    },
    {
      id: 'msg-3',
      sender: 'assistant',
      timestamp: 'Today at 10:49 AM',
      text: 'I ran a simulation modeling 4 engineering hires (~$80,000/mo in combined incremental payroll and overhead) paired with a 60-day lag on pending enterprise renewals.',
      structuredCard: {
        title: 'Projected Scenario Impact: 4 Hires + 60-Day Renewal Lag',
        metrics: [
          { label: 'Projected Runway', value: '18.4 Months', trend: '-11.1 Months Buffer' },
          { label: 'Projected Monthly Net Burn', value: '$164,000 / mo', trend: '+$80,000/mo' },
          { label: 'Estimated Cash at Month 12', value: '$1,120,000', trend: 'Healthy threshold' },
          { label: 'Target Fundraise Window', value: 'Q1-Q2 2028', trend: 'Recommended Timing' },
        ],
        recommendation:
          'Consider staggering the 4 hires across January (2 engineers) and April (2 engineers). This preserves an estimated 5.2 additional months of runway while pipeline contracts close.',
        riskScore: 'Moderate',
      },
    },
  ]);

  const [input, setInput] = useState('');

  const samplePrompts = [
    'How do our SaaS unit economics compare to Series A benchmarks?',
    'What is our projected path to cash-flow breakeven at current burn rates?',
    'Identify any vendor contracts with rising monthly spend over the last 90 days.',
    'Draft a monthly investor performance update summarizing November financials.',
  ];

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      timestamp: 'Just now',
      text: input,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    setTimeout(() => {
      const botMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        timestamp: 'Just now',
        text: `Analysis generated for: "${input}". Based on your $3.84M annualized ARR and $2.48M in liquid cash, your growth and margin efficiency indicators show strong performance with an estimated Rule of 40 score of 54.2%.`,
        structuredCard: {
          title: 'Financial Assessment Summary',
          metrics: [
            { label: 'Rule of 40 (Est.)', value: '54.2%', trend: 'Strong Efficiency' },
            { label: 'Sales Efficiency', value: '1.24', trend: 'Healthy Payback' },
            { label: 'Gross Margin', value: '82.4%', trend: 'Direct COGS Optimized' },
          ],
          recommendation:
            'Maintain steady marketing acquisition spend while reviewing inactive SaaS subscriptions to protect operating margins.',
          riskScore: 'Low',
        },
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 700);
  };

  return (
    <div className="space-y-6 pb-12 flex flex-col h-[calc(100vh-140px)]">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800 shrink-0">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white tracking-tight">AI Financial Advisor & Copilot</h1>
            <Badge variant="brand" size="sm" dot>
              Grounded in Reconciled Ledger
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Financial intelligence assistant synthesizing bank statement records, historical spending trends, and growth metrics.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="neutral" size="md">
            <ShieldCheck className="w-3.5 h-3.5 inline mr-1 text-emerald-400" /> Grounded in Source Records
          </Badge>
        </div>
      </div>

      {/* Main Chat Thread Area */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 text-xs ${
              msg.sender === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {msg.sender === 'assistant' && (
              <div className="w-8 h-8 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div
              className={`max-w-2xl rounded-2xl p-4 leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white rounded-br-sm'
                  : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-sm shadow-lg'
              }`}
            >
              <div className="flex items-center justify-between mb-1 text-[10px] opacity-70">
                <span>{msg.sender === 'user' ? 'Founder' : 'AI Financial Advisor'}</span>
                <span>{msg.timestamp}</span>
              </div>
              <p className="whitespace-pre-wrap">{msg.text}</p>

              {/* Structured Card if present */}
              {msg.structuredCard && (
                <div className="mt-3 p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white text-xs">
                      {msg.structuredCard.title}
                    </span>
                    <Badge
                      variant={
                        msg.structuredCard.riskScore === 'Low'
                          ? 'success'
                          : msg.structuredCard.riskScore === 'Moderate'
                          ? 'warning'
                          : 'danger'
                      }
                      size="sm"
                    >
                      {msg.structuredCard.riskScore} Risk
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {msg.structuredCard.metrics.map((m) => (
                      <div key={m.label} className="p-2 rounded bg-slate-900 border border-slate-800/80">
                        <span className="text-[10px] text-slate-400 block">{m.label}</span>
                        <div className="font-mono font-bold text-white text-sm mt-0.5">
                          {m.value}
                        </div>
                        {m.trend && (
                          <span className="text-[10px] text-blue-400 font-medium">
                            {m.trend}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="p-2.5 rounded-lg bg-blue-950/20 border border-blue-900/30 text-[11px] text-slate-300">
                    <span className="text-blue-400 font-bold block mb-0.5">
                      Advisory Suggestion:
                    </span>
                    {msg.structuredCard.recommendation}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Quick Prompts Bar */}
      <div className="shrink-0 pt-2">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 text-[11px]">
          <span className="text-slate-500 font-medium whitespace-nowrap">Suggested:</span>
          {samplePrompts.map((prompt) => (
            <button
              key={prompt}
              onClick={() => setInput(prompt)}
              className="whitespace-nowrap px-2.5 py-1 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Box */}
        <div className="p-2 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-2">
          <input
            type="text"
            placeholder="Ask about burn rates, hiring runway impact, unit economics, or expense trends..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 bg-transparent px-3 text-xs text-white placeholder-slate-500 focus:outline-none"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="p-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white transition-all shadow-md"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
