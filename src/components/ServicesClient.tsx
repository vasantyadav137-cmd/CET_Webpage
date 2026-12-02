'use client';

import { useState } from 'react';
import { Check, CheckCircle2, Clock, Send, Sparkles } from 'lucide-react';
import { StatusBadge } from './Badges';

const PLANS = [
  {
    id: 'CAP Counselor — ₹6,000',
    title: 'CAP Counselor',
    price: '₹6,000',
    subtitle: 'Complete CAP Round & Option-Form Guidance',
    highlighted: false,
    features: [
      'College selection list tailored to your CET percentile & category',
      'CAP Round 1, 2 & 3 choice-filling order strategy',
      'Document verification & Freeze/Betterment guidance',
      'Spot / Institute-level round assistance',
    ],
  },
  {
    id: 'Personal Mentor — ₹7,000',
    title: 'Personal Mentor',
    price: '₹7,000',
    subtitle: '1-on-1 Academic Roadmap & Exam Strategy',
    highlighted: false,
    features: [
      'Customized 12th HSC + MHT-CET study roadmap',
      'Regular check-ins, reminders & mock-test analysis',
      'Subject-wise weightage & speed/accuracy strategy',
      'Doubt escalation & weekly target tracking',
    ],
  },
  {
    id: 'Mentor + Counselor Combo — ₹12,000',
    title: 'Mentor + Counselor Combo',
    price: '₹12,000',
    subtitle: 'End-to-End Prep + CAP Admission Support',
    highlighted: true,
    badge: 'Best Value — Save ₹1,000',
    features: [
      'Everything in Personal Mentor (₹7,000 value)',
      'Everything in CAP Counselor (₹6,000 value)',
      'Priority 1-on-1 calls from exam prep through final seat allotment',
      'Personalized preference list review before every CAP round',
    ],
  },
];

const UPCOMING_PACKS = [
  {
    title: 'Custom CAP Option-Form PDF',
    desc: 'Downloadable, category-calibrated college preference sheet sorted by your exact percentile and preferred cities.',
  },
  {
    title: 'Formula Revision Pack',
    desc: 'High-yield Physics, Chemistry, and Mathematics / Biology last-minute formula & reaction handbook.',
  },
];

export default function ServicesClient() {
  const [selectedPlan, setSelectedPlan] = useState('Mentor + Counselor Combo — ₹12,000');
  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [examTarget, setExamTarget] = useState('MHT-CET (PCM)');
  const [percentileOrScore, setPercentileOrScore] = useState('');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSelectPlan = (planId: string) => {
    setSelectedPlan(planId);
    const el = document.getElementById('booking-form');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    setSubmitting(true);

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          student_name: studentName,
          phone,
          email,
          exam_target: examTarget,
          percentile_or_score: percentileOrScore,
          selected_plan: selectedPlan,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not submit your booking.');
      } else {
        setSuccess(true);
        setStudentName('');
        setPhone('');
        setEmail('');
        setPercentileOrScore('');
        setMessage('');
      }
    } catch {
      setError('Network error while submitting booking.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-12">
      {/* 3 Pricing Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {PLANS.map((plan) => (
          <div
            key={plan.id}
            className={`academic-card p-6 sm:p-7 flex flex-col justify-between gap-6 relative ${
              plan.highlighted ? 'ring-2 ring-[#1D4ED8] shadow-lg' : ''
            }`}
          >
            {plan.badge && (
              <span className="absolute -top-3.5 left-6 inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold btn-primary-gradient shadow-sm">
                <Sparkles className="w-3.5 h-3.5" />
                {plan.badge}
              </span>
            )}

            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-bold text-[#0F172A]">{plan.title}</h2>
                <p className="text-xs text-[#475569] mt-1">{plan.subtitle}</p>
              </div>

              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-[#0F172A]">{plan.price}</span>
                <span className="text-xs font-medium text-[#475569]">/ complete season</span>
              </div>

              <ul className="space-y-2.5 pt-2">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-[#475569]">
                    <Check className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => handleSelectPlan(plan.id)}
              className={`w-full py-3 rounded-xl text-sm font-semibold transition-all ${
                plan.highlighted
                  ? 'btn-primary-gradient'
                  : 'bg-slate-100 text-[#0F172A] hover:bg-slate-200'
              }`}
            >
              Enroll in {plan.title}
            </button>
          </div>
        ))}
      </div>

      {/* Teaser Cards for Upcoming Digital Packs */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[#0F172A]">Upcoming Digital Packs</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {UPCOMING_PACKS.map((pack) => (
            <div
              key={pack.title}
              className="academic-card p-5 flex items-start justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-[#0F172A]">{pack.title}</h3>
                  <StatusBadge status="Coming Soon" />
                </div>
                <p className="text-sm text-[#475569]">{pack.desc}</p>
              </div>
              <Clock className="w-5 h-5 text-slate-400 shrink-0 mt-1" />
            </div>
          ))}
        </div>
      </div>

      {/* Book / Enroll Form */}
      <div id="booking-form" className="academic-card p-6 sm:p-8 max-w-3xl mx-auto space-y-6">
        <div>
          <h2 className="text-2xl font-extrabold text-[#0F172A]">
            Book / Enroll for Mentorship &amp; Counseling
          </h2>
          <p className="text-sm text-[#475569] mt-1">
            Submit your details below. Our academic counselor will contact you within 24 hours.
          </p>
        </div>

        {success && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-sm text-[#166534]">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Enrollment Request Received!</p>
              <p>We have saved your booking details and will reach out on your phone/email soon.</p>
            </div>
          </div>
        )}

        {error && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
                Student Full Name <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                required
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="e.g. Aarav Deshmukh"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
                Phone / WhatsApp <span className="text-red-600">*</span>
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. +91 98XXXXXXXX"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
                Email Address <span className="text-red-600">*</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. aarav@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
                Exam Target <span className="text-red-600">*</span>
              </label>
              <select
                value={examTarget}
                onChange={(e) => setExamTarget(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F172A] bg-white focus:outline-none focus:border-[#1D4ED8]"
              >
                <option value="MHT-CET (PCM)">MHT-CET (PCM)</option>
                <option value="MHT-CET (PCB)">MHT-CET (PCB)</option>
                <option value="12th HSC Science">12th HSC Science</option>
                <option value="12th HSC + MHT-CET">12th HSC + MHT-CET</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
                Selected Plan <span className="text-red-600">*</span>
              </label>
              <select
                value={selectedPlan}
                onChange={(e) => setSelectedPlan(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F172A] bg-white focus:outline-none focus:border-[#1D4ED8]"
              >
                {PLANS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.id}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
                Current Percentile / Expected Score
              </label>
              <input
                type="text"
                value={percentileOrScore}
                onChange={(e) => setPercentileOrScore(e.target.value)}
                placeholder="e.g. 95.8%ile or 88% in HSC"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
              Message / Questions (Optional)
            </label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your preferred cities, target branches, or any questions..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary-gradient w-full sm:w-auto px-7 py-3 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" />
            {submitting ? 'Submitting...' : 'Submit Enrollment Request'}
          </button>
        </form>
      </div>
    </div>
  );
}
