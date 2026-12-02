'use client';

import { useMemo, useState } from 'react';
import {
  BookOpen,
  Calendar,
  Clock,
  Download,
  FileText,
  Filter,
  HelpCircle,
  Layers,
  ListChecks,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  ExamCategory,
  NoteFormat,
  ResourceItem,
  ResourceType,
  Stream,
  Subject,
} from '@/types/database';
import { StatusBadge, SubjectBadge } from './Badges';

interface ResourceLibraryProps {
  examCategory: ExamCategory;
  initialResources: ResourceItem[];
  initialSearch?: string;
}

const TABS: { id: ResourceType; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'notes', label: 'Notes', icon: BookOpen },
  { id: 'pyq', label: 'PYQs', icon: FileText },
  { id: 'important_questions', label: 'Important Questions', icon: HelpCircle },
  { id: 'important_topics', label: 'Important Topics', icon: Sparkles },
  { id: 'syllabus', label: 'Syllabus', icon: ListChecks },
  { id: 'timetable', label: 'Timetable', icon: Calendar },
];

const HSC_SUBJECTS: ('All' | Subject)[] = [
  'All',
  'Physics',
  'Chemistry',
  'Mathematics',
  'Biology',
  'English',
];

const CET_PCM_SUBJECTS: ('All' | Subject)[] = ['All', 'Physics', 'Chemistry', 'Mathematics'];
const CET_PCB_SUBJECTS: ('All' | Subject)[] = ['All', 'Physics', 'Chemistry', 'Biology'];

const NOTE_FORMATS: ('All' | Exclude<NoteFormat, null>)[] = [
  'All',
  'Chapter-wise',
  'Complete Module',
  'Formula Sheet',
  'Short Notes',
];

export default function ResourceLibrary({
  examCategory,
  initialResources,
  initialSearch = '',
}: ResourceLibraryProps) {
  const [activeTab, setActiveTab] = useState<ResourceType>('notes');
  const [cetStream, setCetStream] = useState<'PCM' | 'PCB'>('PCM');
  const [selectedSubject, setSelectedSubject] = useState<'All' | Subject>('All');
  const [selectedNoteFormat, setSelectedNoteFormat] = useState<'All' | Exclude<NoteFormat, null>>('All');
  const [searchQuery, setSearchQuery] = useState(initialSearch);

  const availableSubjects = useMemo(() => {
    if (examCategory === '12th_hsc') return HSC_SUBJECTS;
    return cetStream === 'PCM' ? CET_PCM_SUBJECTS : CET_PCB_SUBJECTS;
  }, [examCategory, cetStream]);

  const handleStreamChange = (stream: 'PCM' | 'PCB') => {
    setCetStream(stream);
    if (stream === 'PCM' && selectedSubject === 'Biology') setSelectedSubject('All');
    if (stream === 'PCB' && selectedSubject === 'Mathematics') setSelectedSubject('All');
  };

  const filteredResources = useMemo(() => {
    return initialResources.filter((item) => {
      if (item.resource_type !== activeTab) return false;

      if (examCategory === 'mht_cet') {
        const matchesStream: Stream[] = [cetStream, 'Both'];
        if (!matchesStream.includes(item.stream)) return false;
      }

      if (selectedSubject !== 'All' && item.subject !== selectedSubject && item.subject !== 'All') {
        return false;
      }

      if (activeTab === 'notes' && selectedNoteFormat !== 'All') {
        if (item.note_format !== selectedNoteFormat) return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay = `${item.chapter_or_title} ${item.subject} ${item.description ?? ''} ${
          item.year_label ?? ''
        } ${item.note_format ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });
  }, [
    initialResources,
    activeTab,
    examCategory,
    cetStream,
    selectedSubject,
    selectedNoteFormat,
    searchQuery,
  ]);

  return (
    <div className="space-y-6">
      {/* MHT-CET Stream Toggle */}
      {examCategory === 'mht_cet' && (
        <div className="academic-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-bold text-[#0F172A]">Select MHT-CET Stream</h2>
            <p className="text-xs text-[#475569]">
              Switch between Engineering (PCM) and Pharmacy / Agriculture (PCB) study resources.
            </p>
          </div>
          <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-[#E2E8F0] self-start sm:self-auto">
            {(['PCM', 'PCB'] as const).map((stream) => (
              <button
                key={stream}
                type="button"
                onClick={() => handleStreamChange(stream)}
                className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
                  cetStream === stream
                    ? 'bg-white text-[#1D4ED8] shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {stream === 'PCM' ? 'PCM (Engineering)' : 'PCB (Pharmacy / Agri)'}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 6 Resource Tabs */}
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-2 flex flex-wrap gap-1.5">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                isActive
                  ? 'btn-primary-gradient shadow-sm'
                  : 'text-[#475569] hover:text-[#0F172A] hover:bg-slate-50'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Filters Bar */}
      <div className="academic-card p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#475569] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chapter, topic, year..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#1D4ED8]"
            />
          </div>

          {/* Subject Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#475569] mr-1">
              <Filter className="w-3.5 h-3.5" />
              Subject:
            </span>
            {availableSubjects.map((subj) => (
              <button
                key={subj}
                type="button"
                onClick={() => setSelectedSubject(subj)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  selectedSubject === subj
                    ? 'bg-[#1D4ED8] text-white'
                    : 'bg-slate-100 text-[#475569] hover:bg-slate-200'
                }`}
              >
                {subj}
              </button>
            ))}
          </div>
        </div>

        {/* Note Type Filter inside Notes Tab */}
        {activeTab === 'notes' && (
          <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#475569] mr-1">
              <Layers className="w-3.5 h-3.5" />
              Note Format:
            </span>
            {NOTE_FORMATS.map((fmt) => (
              <button
                key={fmt}
                type="button"
                onClick={() => setSelectedNoteFormat(fmt)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  selectedNoteFormat === fmt
                    ? 'bg-[#0F172A] text-white'
                    : 'bg-slate-100 text-[#475569] hover:bg-slate-200'
                }`}
              >
                {fmt}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Results Grid */}
      {filteredResources.length === 0 ? (
        <div className="academic-card p-10 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto text-[#475569]">
            <Clock className="w-6 h-6" />
          </div>
          <div className="flex justify-center">
            <StatusBadge status="Coming Soon" />
          </div>
          <h3 className="text-lg font-bold text-[#0F172A]">
            No matching materials published yet
          </h3>
          <p className="text-sm text-[#475569] max-w-md mx-auto">
            Try clearing your filters or check back soon. New verified PDFs for this section are
            being added via our academic team.
          </p>
          <button
            type="button"
            disabled
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-slate-100 text-slate-400 cursor-not-allowed"
          >
            <Download className="w-4 h-4" />
            Coming Soon
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredResources.map((item) => {
            const isPending = item.edition_status === 'Coming Soon' || !item.file_url;
            const badgeStatus = isPending ? 'Coming Soon' : item.edition_status;

            return (
              <article key={item.id} className="academic-card p-5 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <SubjectBadge subject={item.subject} />
                    <StatusBadge status={badgeStatus} />
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#0F172A] leading-snug">
                      {item.chapter_or_title}
                    </h3>
                    {item.description && (
                      <p className="text-sm text-[#475569] mt-1.5 line-clamp-2">
                        {item.description}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569]">
                    {item.note_format && (
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 font-medium text-[#0F172A]">
                        {item.note_format}
                      </span>
                    )}
                    {item.year_label && (
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 font-medium">
                        {item.year_label}
                      </span>
                    )}
                    {examCategory === 'mht_cet' && (
                      <span className="px-2 py-0.5 rounded-md bg-blue-50 text-[#1D4ED8] font-medium">
                        {item.stream}
                      </span>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E2E8F0]">
                  {isPending ? (
                    <button
                      type="button"
                      disabled
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-100 text-slate-400 cursor-not-allowed"
                    >
                      <Clock className="w-4 h-4" />
                      Coming Soon
                    </button>
                  ) : (
                    <a
                      href={item.file_url!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold btn-primary-gradient"
                    >
                      <Download className="w-4 h-4" />
                      Download PDF
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
