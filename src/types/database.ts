export type ExamCategory = '12th_hsc' | 'mht_cet';

export type ResourceType =
  | 'notes'
  | 'pyq'
  | 'important_questions'
  | 'important_topics'
  | 'syllabus'
  | 'timetable';

export type Subject =
  | 'Physics'
  | 'Chemistry'
  | 'Mathematics'
  | 'Biology'
  | 'English'
  | 'All';

export type Stream = 'PCM' | 'PCB' | 'Both';

export type NoteFormat =
  | 'Chapter-wise'
  | 'Complete Module'
  | 'Formula Sheet'
  | 'Short Notes'
  | null;

export type EditionStatus = 'Current' | 'Previous Year' | 'Coming Soon';

export interface ResourceItem {
  id: string;
  exam_category: ExamCategory;
  resource_type: ResourceType;
  subject: Subject;
  stream: Stream;
  note_format: NoteFormat;
  chapter_or_title: string;
  year_label: string | null;
  edition_status: EditionStatus;
  file_url: string | null;
  description: string | null;
  created_at: string;
}

export type CollegeType = 'Government' | 'Autonomous' | 'Private';
export type CollegeStream = 'Engineering (PCM)' | 'Pharmacy / Agri (PCB)' | 'Both';
export type CollegeStatus = 'Published' | 'Coming Soon';

export interface CollegeItem {
  id: string;
  name: string;
  city: string;
  college_type: CollegeType;
  stream: CollegeStream;
  top_branches: string;
  cutoff_range: string;
  official_url: string | null;
  status: CollegeStatus;
  created_at: string;
}

export interface CollegeCutoffItem {
  id: string;
  college_name: string;
  city: string;
  branch: string;
  category: string;
  seat_type: string;
  closing_percentile: number;
  closing_rank: number | null;
  year_label: string;
}

export interface BookingItem {
  id: string;
  student_name: string;
  phone: string;
  email: string;
  exam_target: string;
  percentile_or_score: string | null;
  selected_plan: string;
  message: string | null;
  status: string;
  created_at: string;
}
