import { EditionStatus, Subject } from '@/types/database';

const SUBJECT_STYLES: Record<Subject, { bg: string; text: string }> = {
  Physics: { bg: '#DBEAFE', text: '#1D4ED8' },
  Chemistry: { bg: '#FEF3C7', text: '#B45309' },
  Mathematics: { bg: '#EDE9FE', text: '#6D28D9' },
  Biology: { bg: '#DCFCE7', text: '#15803D' },
  English: { bg: '#FCE7F3', text: '#BE185D' },
  All: { bg: '#F1F5F9', text: '#334155' },
};

const STATUS_STYLES: Record<EditionStatus, { bg: string; text: string }> = {
  Current: { bg: '#DCFCE7', text: '#166534' },
  'Previous Year': { bg: '#FEF3C7', text: '#92400E' },
  'Coming Soon': { bg: '#F1F5F9', text: '#475569' },
};

export function SubjectBadge({ subject }: { subject: Subject }) {
  const style = SUBJECT_STYLES[subject] ?? SUBJECT_STYLES.All;
  return (
    <span
      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold"
      style={{ backgroundColor: style.bg, color: style.text }}
    >
      {subject}
    </span>
  );
}

export function StatusBadge({ status }: { status: EditionStatus }) {
  const style = STATUS_STYLES[status] ?? STATUS_STYLES['Coming Soon'];
  return (
    <span
      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold"
      style={{ backgroundColor: style.bg, color: style.text }}
    >
      {status}
    </span>
  );
}
