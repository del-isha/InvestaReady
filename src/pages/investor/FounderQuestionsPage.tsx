import React, { useState } from 'react';
import {
  MessageSquareQuote,
  Send,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Building,
  Paperclip,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { founderQAList, portfolioCompanies } from '../../data/mockData';
import { Badge } from '../../components/common/Badge';

export const FounderQuestionsPage: React.FC = () => {
  const [questions, setQuestions] = useState(founderQAList);
  const [selectedCompany, setSelectedCompany] = useState(portfolioCompanies[0].name);
  const [newQuestionText, setNewQuestionText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestionText.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const newQ = {
        id: `QA-${Date.now()}`,
        companyName: selectedCompany,
        sender: 'Sarah Jenkins (General Partner)',
        date: 'Today',
        question: newQuestionText,
        response: '',
        status: 'Pending Founder Response',
        verifiedDataAttachment: 'Requested Data Attachment: Monthly Reconciliation',
      };
      setQuestions([newQ, ...questions]);
      setNewQuestionText('');
      setIsSubmitting(false);
    }, 400);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white tracking-tight">Founder Due Diligence Q&A</h1>
            <Badge variant="brand" size="sm">
              Due Diligence Inquiries
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Formal inquiry channel between investment committee partners and portfolio founders with attached source records.
          </p>
        </div>
      </div>

      {/* Ask Question Card */}
      <form onSubmit={handleSubmit} className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageSquareQuote className="w-5 h-5 text-blue-400" />
            <h3 className="text-sm font-bold text-white">Submit Partner Inquiry to Founder</h3>
          </div>
          <Badge variant="brand" size="sm">
            Source Record Attachments
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div>
            <label className="text-slate-400 block mb-1 font-medium">Select Portfolio Company</label>
            <select
              value={selectedCompany}
              onChange={(e) => setSelectedCompany(e.target.value)}
              className="w-full h-9 px-3 bg-slate-950 text-slate-200 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500 font-semibold"
            >
              {portfolioCompanies.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name} ({c.stage})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="text-slate-400 block mb-1 text-xs font-medium">Question / Request Detail</label>
          <textarea
            rows={3}
            placeholder="Ask about burn anomalies, contract closure timings, pipeline updates or specific vendor invoices..."
            value={newQuestionText}
            onChange={(e) => setNewQuestionText(e.target.value)}
            className="w-full p-3 text-xs bg-slate-950 text-slate-200 placeholder-slate-500 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="text-[11px] text-slate-500">
            Founder receives an immediate notification and can reply with cryptographic proof attachments.
          </span>
          <button
            type="submit"
            disabled={!newQuestionText.trim() || isSubmitting}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-semibold shadow-md transition-all flex items-center gap-2"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Send Formal Inquiry</span>
          </button>
        </div>
      </form>

      {/* Threads List */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-white">Active Due Diligence Threads</h3>
        {questions.map((q) => (
          <div
            key={q.id}
            className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4"
          >
            {/* Top Question Meta */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-sm">{q.companyName}</span>
                <span className="text-slate-500 text-xs">•</span>
                <span className="text-xs text-slate-400">Asked by {q.sender}</span>
                <span className="text-slate-500 text-xs">•</span>
                <span className="text-[11px] text-slate-500">{q.date}</span>
              </div>
              <Badge
                variant={q.status === 'Answered' ? 'success' : 'warning'}
                size="sm"
                dot
              >
                {q.status}
              </Badge>
            </div>

            {/* Question Text */}
            <div className="text-xs text-slate-200 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80 leading-relaxed">
              <span className="font-semibold text-blue-400 block mb-1">Investor Question:</span>
              {q.question}
            </div>

            {/* Founder Response if Answered */}
            {q.response ? (
              <div className="text-xs text-slate-200 bg-emerald-950/20 p-3.5 rounded-xl border border-emerald-900/40 leading-relaxed space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-emerald-400 block">Founder Response:</span>
                  <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified
                  </span>
                </div>
                <p>{q.response}</p>
                {q.verifiedDataAttachment && (
                  <div className="pt-2 border-t border-emerald-900/30 text-[11px] text-slate-400 flex items-center gap-2">
                    <Paperclip className="w-3.5 h-3.5 text-blue-400" />
                    <span className="text-blue-300 font-mono">{q.verifiedDataAttachment}</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-xs text-slate-400 italic bg-slate-950/40 p-3 rounded-xl border border-slate-800/60 flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400 animate-spin" />
                <span>Founder received notification. Awaiting executive reply and ledger proof.</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
