'use client';

import { useEffect, useState } from 'react';
import {
  BookOpen,
  Building2,
  CheckCircle2,
  FileSpreadsheet,
  Lock,
  LogOut,
  Pencil,
  Plus,
  RefreshCw,
  Trash2,
  Upload,
  Users,
} from 'lucide-react';
import {
  BookingItem,
  CollegeCutoffItem,
  CollegeItem,
  CollegeStatus,
  CollegeStream,
  CollegeType,
  EditionStatus,
  ExamCategory,
  NoteFormat,
  ResourceItem,
  ResourceType,
  Stream,
  Subject,
} from '@/types/database';
import { StatusBadge, SubjectBadge } from './Badges';

type AdminTab = 'resources' | 'colleges' | 'cutoffs' | 'bookings';

function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

export default function AdminDashboardClient({
  initiallyAuthenticated,
}: {
  initiallyAuthenticated: boolean;
}) {
  const [authenticated, setAuthenticated] = useState(initiallyAuthenticated);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('resources');
  const [toast, setToast] = useState<string | null>(null);

  // Data states
  const [resources, setResources] = useState<ResourceItem[]>([]);
  const [colleges, setColleges] = useState<CollegeItem[]>([]);
  const [cutoffs, setCutoffs] = useState<CollegeCutoffItem[]>([]);
  const [cutoffTotal, setCutoffTotal] = useState(0);
  const [bookings, setBookings] = useState<BookingItem[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  // Resource form state
  const [editingResourceId, setEditingResourceId] = useState<string | null>(null);
  const [resExam, setResExam] = useState<ExamCategory>('12th_hsc');
  const [resType, setResType] = useState<ResourceType>('notes');
  const [resSubject, setResSubject] = useState<Subject>('Physics');
  const [resStream, setResStream] = useState<Stream>('Both');
  const [resNoteFormat, setResNoteFormat] = useState<Exclude<NoteFormat, null>>('Chapter-wise');
  const [resTitle, setResTitle] = useState('');
  const [resYear, setResYear] = useState('2025-26');
  const [resStatus, setResStatus] = useState<EditionStatus>('Current');
  const [resFileUrl, setResFileUrl] = useState('');
  const [resDesc, setResDesc] = useState('');
  const [uploadingPdf, setUploadingPdf] = useState(false);

  // College form state
  const [editingCollegeId, setEditingCollegeId] = useState<string | null>(null);
  const [colName, setColName] = useState('');
  const [colCity, setColCity] = useState('');
  const [colType, setColType] = useState<CollegeType>('Autonomous');
  const [colStream, setColStream] = useState<CollegeStream>('Engineering (PCM)');
  const [colBranches, setColBranches] = useState('');
  const [colCutoff, setColCutoff] = useState('');
  const [colUrl, setColUrl] = useState('');
  const [colStatus, setColStatus] = useState<CollegeStatus>('Published');

  // Cutoff CSV state
  const [parsedCsvRows, setParsedCsvRows] = useState<Record<string, string>[]>([]);
  const [importingCsv, setImportingCsv] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  const fetchAllData = async () => {
    setLoadingData(true);
    try {
      const [rRes, cRes, cutRes, bRes] = await Promise.all([
        fetch('/api/admin/resources'),
        fetch('/api/admin/colleges'),
        fetch('/api/admin/cutoffs'),
        fetch('/api/admin/bookings'),
      ]);

      if (rRes.ok) {
        const d = await rRes.json();
        setResources(d.resources ?? []);
      }
      if (cRes.ok) {
        const d = await cRes.json();
        setColleges(d.colleges ?? []);
      }
      if (cutRes.ok) {
        const d = await cutRes.json();
        setCutoffs(d.cutoffs ?? []);
        setCutoffTotal(d.totalCount ?? 0);
      }
      if (bRes.ok) {
        const d = await bRes.json();
        setBookings(d.bookings ?? []);
      }
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    if (authenticated) {
      fetchAllData();
    }
  }, [authenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Authentication failed.');
      } else {
        setAuthenticated(true);
        setPassword('');
      }
    } catch {
      setAuthError('Network error while signing in.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    setAuthenticated(false);
  };

  const handlePdfUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPdf(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', `${resExam}/${resType}`);

      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(`Upload error: ${data.error}`);
      } else {
        setResFileUrl(data.file_url);
        showToast('PDF uploaded to study-materials bucket!');
      }
    } catch {
      showToast('Failed to upload PDF.');
    } finally {
      setUploadingPdf(false);
    }
  };

  const resetResourceForm = () => {
    setEditingResourceId(null);
    setResTitle('');
    setResFileUrl('');
    setResDesc('');
    setResStatus('Current');
  };

  const handleSaveResource = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...(editingResourceId ? { id: editingResourceId } : {}),
      exam_category: resExam,
      resource_type: resType,
      subject: resSubject,
      stream: resStream,
      note_format: resType === 'notes' ? resNoteFormat : null,
      chapter_or_title: resTitle,
      year_label: resYear || null,
      edition_status: resStatus,
      file_url: resFileUrl || null,
      description: resDesc || null,
    };

    const res = await fetch('/api/admin/resources', {
      method: editingResourceId ? 'PATCH' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(`Error: ${data.error}`);
      return;
    }

    showToast(editingResourceId ? 'Resource updated!' : 'Resource added!');
    resetResourceForm();
    fetchAllData();
  };

  const handleEditResource = (item: ResourceItem) => {
    setEditingResourceId(item.id);
    setResExam(item.exam_category);
    setResType(item.resource_type);
    setResSubject(item.subject);
    setResStream(item.stream);
    if (item.note_format) setResNoteFormat(item.note_format);
    setResTitle(item.chapter_or_title);
    setResYear(item.year_label ?? '');
    setResStatus(item.edition_status);
    setResFileUrl(item.file_url ?? '');
    setResDesc(item.description ?? '');
  };

  const handleToggleResourceStatus = async (item: ResourceItem) => {
    const nextStatus: EditionStatus =
      item.edition_status === 'Coming Soon'
        ? 'Current'
        : item.edition_status === 'Current'
        ? 'Previous Year'
        : 'Coming Soon';

    const res = await fetch('/api/admin/resources', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: item.id, edition_status: nextStatus }),
    });
    if (res.ok) {
      showToast(`Status changed to ${nextStatus}`);
      fetchAllData();
    }
  };

  const handleDeleteResource = async (id: string) => {
    const res = await fetch(`/api/admin/resources?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      showToast('Resource deleted.');
      fetchAllData();
    }
  };

  const resetCollegeForm = () => {
    setEditingCollegeId(null);
    setColName('');
    setColCity('');
    setColBranches('');
    setColCutoff('');
    setColUrl('');
    setColStatus('Published');
  };

  const handleSaveCollege = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...(editingCollegeId ? { id: editingCollegeId } : {}),
      name: colName,
      city: colCity,
      college_type: colType,
      stream: colStream,
      top_branches: colBranches,
      cutoff_range: colCutoff,
      official_url: colUrl || null,
      status: colStatus,
    };

    const res = await fetch('/api/admin/colleges', {
      method: editingCollegeId ? 'PATCH' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(`Error: ${data.error}`);
      return;
    }
    showToast(editingCollegeId ? 'College updated!' : 'College added!');
    resetCollegeForm();
    fetchAllData();
  };

  const handleEditCollege = (col: CollegeItem) => {
    setEditingCollegeId(col.id);
    setColName(col.name);
    setColCity(col.city);
    setColType(col.college_type);
    setColStream(col.stream);
    setColBranches(col.top_branches);
    setColCutoff(col.cutoff_range);
    setColUrl(col.official_url ?? '');
    setColStatus(col.status);
  };

  const handleDeleteCollege = async (id: string) => {
    const res = await fetch(`/api/admin/colleges?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      showToast('College deleted.');
      fetchAllData();
    }
  };

  const handleCsvFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const lines = text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    if (lines.length < 2) {
      showToast('CSV must contain a header row and at least one data row.');
      return;
    }

    const headers = parseCsvLine(lines[0]).map((h) => h.toLowerCase());
    const rows: Record<string, string>[] = [];

    for (let i = 1; i < lines.length; i++) {
      const vals = parseCsvLine(lines[i]);
      const obj: Record<string, string> = {};
      headers.forEach((h, idx) => {
        obj[h] = vals[idx] ?? '';
      });
      if (obj.college_name && obj.branch && obj.closing_percentile) {
        rows.push(obj);
      }
    }

    setParsedCsvRows(rows);
    showToast(`Parsed ${rows.length} cutoff rows ready to import.`);
  };

  const handleImportCutoffs = async () => {
    if (parsedCsvRows.length === 0) return;
    setImportingCsv(true);
    try {
      const res = await fetch('/api/admin/cutoffs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rows: parsedCsvRows }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(`Import error: ${data.error}`);
      } else {
        showToast(`Successfully imported ${data.inserted} cutoff rows!`);
        setParsedCsvRows([]);
        fetchAllData();
      }
    } finally {
      setImportingCsv(false);
    }
  };

  const handleDeleteCutoff = async (id: string) => {
    const res = await fetch(`/api/admin/cutoffs?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      showToast('Cutoff row removed.');
      fetchAllData();
    }
  };

  const handleBookingStatusChange = async (id: string, status: string) => {
    const res = await fetch('/api/admin/bookings', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      showToast(`Booking marked as ${status}`);
      fetchAllData();
    }
  };

  if (!authenticated) {
    return (
      <div className="max-w-md mx-auto my-12 academic-card p-7 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#1D4ED8] flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-[#0F172A]">Admin Panel Login</h2>
          <p className="text-xs text-[#475569]">
            Enter the administrator password configured in your environment variables.
          </p>
        </div>

        {authError && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
            {authError}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
              Admin Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter ADMIN_PASSWORD"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] text-sm text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
            />
          </div>

          <button
            type="submit"
            disabled={authLoading}
            className="btn-primary-gradient w-full py-3 rounded-xl text-sm font-semibold"
          >
            {authLoading ? 'Verifying...' : 'Unlock Admin Dashboard'}
          </button>
        </form>
      </div>
    );
  }

  const tabs: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'resources', label: `Study Resources (${resources.length})`, icon: BookOpen },
    { id: 'colleges', label: `Top Colleges (${colleges.length})`, icon: Building2 },
    { id: 'cutoffs', label: `Cutoff CSV Upload (${cutoffTotal})`, icon: FileSpreadsheet },
    { id: 'bookings', label: `Student Bookings (${bookings.length})`, icon: Users },
  ];

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#0F172A] text-white px-4 py-3 rounded-xl shadow-lg text-sm font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          {toast}
        </div>
      )}

      {/* Top Controls & Tabs */}
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  active
                    ? 'btn-primary-gradient'
                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-slate-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={fetchAllData}
            disabled={loadingData}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#475569] hover:bg-slate-100"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-red-600 hover:bg-red-50"
          >
            <LogOut className="w-3.5 h-3.5" />
            Logout
          </button>
        </div>
      </div>

      {/* TAB 1: STUDY RESOURCES */}
      {activeTab === 'resources' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <form onSubmit={handleSaveResource} className="academic-card p-6 space-y-4 h-fit">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#0F172A]">
                {editingResourceId ? 'Edit Resource' : 'Add Study Resource'}
              </h2>
              {editingResourceId && (
                <button
                  type="button"
                  onClick={resetResourceForm}
                  className="text-xs font-semibold text-[#1D4ED8] hover:underline"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">Exam</label>
                <select
                  value={resExam}
                  onChange={(e) => setResExam(e.target.value as ExamCategory)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] text-xs bg-white"
                >
                  <option value="12th_hsc">12th HSC</option>
                  <option value="mht_cet">MHT-CET</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">Type</label>
                <select
                  value={resType}
                  onChange={(e) => setResType(e.target.value as ResourceType)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] text-xs bg-white"
                >
                  <option value="notes">Notes</option>
                  <option value="pyq">PYQs</option>
                  <option value="important_questions">Important Questions</option>
                  <option value="important_topics">Important Topics</option>
                  <option value="syllabus">Syllabus</option>
                  <option value="timetable">Timetable</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">Subject</label>
                <select
                  value={resSubject}
                  onChange={(e) => setResSubject(e.target.value as Subject)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] text-xs bg-white"
                >
                  <option value="Physics">Physics</option>
                  <option value="Chemistry">Chemistry</option>
                  <option value="Mathematics">Mathematics</option>
                  <option value="Biology">Biology</option>
                  <option value="English">English</option>
                  <option value="All">All</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">Stream</label>
                <select
                  value={resStream}
                  onChange={(e) => setResStream(e.target.value as Stream)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] text-xs bg-white"
                >
                  <option value="Both">Both</option>
                  <option value="PCM">PCM</option>
                  <option value="PCB">PCB</option>
                </select>
              </div>
            </div>

            {resType === 'notes' && (
              <div>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">Note Format</label>
                <select
                  value={resNoteFormat}
                  onChange={(e) =>
                    setResNoteFormat(e.target.value as Exclude<NoteFormat, null>)
                  }
                  className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] text-xs bg-white"
                >
                  <option value="Chapter-wise">Chapter-wise</option>
                  <option value="Complete Module">Complete Module</option>
                  <option value="Formula Sheet">Formula Sheet</option>
                  <option value="Short Notes">Short Notes</option>
                </select>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-[#0F172A] mb-1">
                Chapter / Title *
              </label>
              <input
                type="text"
                required
                value={resTitle}
                onChange={(e) => setResTitle(e.target.value)}
                placeholder="e.g. Rotational Dynamics"
                className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">Year Label</label>
                <input
                  type="text"
                  value={resYear}
                  onChange={(e) => setResYear(e.target.value)}
                  placeholder="e.g. 2025-26"
                  className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">
                  Edition Status
                </label>
                <select
                  value={resStatus}
                  onChange={(e) => setResStatus(e.target.value as EditionStatus)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] text-xs bg-white"
                >
                  <option value="Current">Current</option>
                  <option value="Previous Year">Previous Year</option>
                  <option value="Coming Soon">Coming Soon</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0F172A] mb-1">
                Upload PDF to `study-materials`
              </label>
              <label className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-dashed border-blue-300 bg-blue-50/50 text-xs font-semibold text-[#1D4ED8] cursor-pointer hover:bg-blue-50">
                <Upload className="w-4 h-4" />
                {uploadingPdf ? 'Uploading PDF...' : 'Choose PDF File'}
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handlePdfUpload}
                  className="hidden"
                />
              </label>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0F172A] mb-1">
                PDF URL (auto-filled on upload)
              </label>
              <input
                type="url"
                value={resFileUrl}
                onChange={(e) => setResFileUrl(e.target.value)}
                placeholder="https://... or leave empty for Coming Soon"
                className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0F172A] mb-1">Description</label>
              <textarea
                rows={2}
                value={resDesc}
                onChange={(e) => setResDesc(e.target.value)}
                placeholder="Optional short summary..."
                className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] text-xs"
              />
            </div>

            <button
              type="submit"
              className="btn-primary-gradient w-full py-2.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              {editingResourceId ? 'Update Resource' : 'Save Resource'}
            </button>
          </form>

          <div className="lg:col-span-2 academic-card p-5 space-y-4">
            <h3 className="text-base font-bold text-[#0F172A]">All Indexed Resources</h3>
            {resources.length === 0 ? (
              <p className="text-sm text-[#475569]">No resources found in database.</p>
            ) : (
              <div className="space-y-3 max-h-[680px] overflow-y-auto pr-1">
                {resources.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded-md bg-slate-200 text-[11px] font-bold text-[#0F172A]">
                          {item.exam_category}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-white border border-[#E2E8F0] text-[11px] font-semibold">
                          {item.resource_type}
                        </span>
                        <SubjectBadge subject={item.subject} />
                        <button
                          type="button"
                          onClick={() => handleToggleResourceStatus(item)}
                          title="Click to cycle status"
                          className="cursor-pointer"
                        >
                          <StatusBadge status={item.edition_status} />
                        </button>
                      </div>
                      <p className="text-sm font-bold text-[#0F172A]">{item.chapter_or_title}</p>
                      <p className="text-xs text-[#475569]">
                        {item.note_format ? `${item.note_format} • ` : ''}
                        {item.year_label || 'No year'} &bull;{' '}
                        {item.file_url ? 'PDF Linked' : 'No PDF'}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleEditResource(item)}
                        className="p-2 rounded-lg bg-white border border-[#E2E8F0] text-[#475569] hover:text-[#1D4ED8]"
                        title="Edit"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteResource(item.id)}
                        className="p-2 rounded-lg bg-white border border-[#E2E8F0] text-red-600 hover:bg-red-50"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: TOP COLLEGES */}
      {activeTab === 'colleges' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <form onSubmit={handleSaveCollege} className="academic-card p-6 space-y-4 h-fit">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#0F172A]">
                {editingCollegeId ? 'Edit College' : 'Add College'}
              </h2>
              {editingCollegeId && (
                <button
                  type="button"
                  onClick={resetCollegeForm}
                  className="text-xs font-semibold text-[#1D4ED8] hover:underline"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0F172A] mb-1">
                College Name *
              </label>
              <input
                type="text"
                required
                value={colName}
                onChange={(e) => setColName(e.target.value)}
                placeholder="e.g. COEP Technological University"
                className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">City *</label>
                <input
                  type="text"
                  required
                  value={colCity}
                  onChange={(e) => setColCity(e.target.value)}
                  placeholder="e.g. Pune"
                  className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">Type</label>
                <select
                  value={colType}
                  onChange={(e) => setColType(e.target.value as CollegeType)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] text-xs bg-white"
                >
                  <option value="Government">Government</option>
                  <option value="Autonomous">Autonomous</option>
                  <option value="Private">Private</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">Stream</label>
                <select
                  value={colStream}
                  onChange={(e) => setColStream(e.target.value as CollegeStream)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] text-xs bg-white"
                >
                  <option value="Engineering (PCM)">Engineering (PCM)</option>
                  <option value="Pharmacy / Agri (PCB)">Pharmacy / Agri (PCB)</option>
                  <option value="Both">Both</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">Status</label>
                <select
                  value={colStatus}
                  onChange={(e) => setColStatus(e.target.value as CollegeStatus)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] text-xs bg-white"
                >
                  <option value="Published">Published</option>
                  <option value="Coming Soon">Coming Soon</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0F172A] mb-1">Top Branches</label>
              <input
                type="text"
                value={colBranches}
                onChange={(e) => setColBranches(e.target.value)}
                placeholder="e.g. CSE, ENTC, Mechanical"
                className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0F172A] mb-1">Cutoff Range</label>
              <input
                type="text"
                value={colCutoff}
                onChange={(e) => setColCutoff(e.target.value)}
                placeholder="e.g. 98.5% - 99.8%"
                className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0F172A] mb-1">Official URL</label>
              <input
                type="url"
                value={colUrl}
                onChange={(e) => setColUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-3 py-2 rounded-xl border border-[#E2E8F0] text-xs"
              />
            </div>

            <button
              type="submit"
              className="btn-primary-gradient w-full py-2.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              {editingCollegeId ? 'Update College' : 'Save College'}
            </button>
          </form>

          <div className="lg:col-span-2 academic-card p-5 space-y-4">
            <h3 className="text-base font-bold text-[#0F172A]">Colleges Directory</h3>
            {colleges.length === 0 ? (
              <p className="text-sm text-[#475569]">No colleges added yet.</p>
            ) : (
              <div className="space-y-3 max-h-[680px] overflow-y-auto pr-1">
                {colleges.map((col) => (
                  <div
                    key={col.id}
                    className="p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-md bg-blue-50 text-[#1D4ED8] text-[11px] font-bold">
                          {col.college_type}
                        </span>
                        <StatusBadge
                          status={col.status === 'Published' ? 'Current' : 'Coming Soon'}
                        />
                      </div>
                      <p className="text-sm font-bold text-[#0F172A] mt-1">{col.name}</p>
                      <p className="text-xs text-[#475569]">
                        {col.city} &bull; {col.stream} &bull; {col.cutoff_range}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleEditCollege(col)}
                        className="p-2 rounded-lg bg-white border border-[#E2E8F0] text-[#475569] hover:text-[#1D4ED8]"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteCollege(col.id)}
                        className="p-2 rounded-lg bg-white border border-[#E2E8F0] text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: CUTOFF CSV UPLOAD */}
      {activeTab === 'cutoffs' && (
        <div className="space-y-6">
          <div className="academic-card p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#0F172A]">Bulk Import CAP Cutoffs (CSV)</h2>
            <p className="text-xs sm:text-sm text-[#475569]">
              Expected CSV header columns:{' '}
              <code className="px-1.5 py-0.5 rounded bg-slate-100 text-[#0F172A] font-mono text-xs">
                college_name, city, branch, category, seat_type, closing_percentile, closing_rank, year_label
              </code>
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-blue-300 bg-blue-50/50 text-sm font-semibold text-[#1D4ED8] cursor-pointer hover:bg-blue-50">
                <Upload className="w-4 h-4" />
                Select CSV File
                <input
                  type="file"
                  accept=".csv,text/csv"
                  onChange={handleCsvFileChange}
                  className="hidden"
                />
              </label>

              {parsedCsvRows.length > 0 && (
                <button
                  type="button"
                  onClick={handleImportCutoffs}
                  disabled={importingCsv}
                  className="btn-primary-gradient px-5 py-2.5 rounded-xl text-sm font-semibold"
                >
                  {importingCsv
                    ? 'Importing...'
                    : `Import ${parsedCsvRows.length} Rows to Supabase`}
                </button>
              )}
            </div>

            {parsedCsvRows.length > 0 && (
              <div className="overflow-x-auto border border-[#E2E8F0] rounded-xl">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-[#E2E8F0]">
                    <tr>
                      <th className="p-2.5">College</th>
                      <th className="p-2.5">City</th>
                      <th className="p-2.5">Branch</th>
                      <th className="p-2.5">Category</th>
                      <th className="p-2.5">Seat</th>
                      <th className="p-2.5">Percentile</th>
                      <th className="p-2.5">Year</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {parsedCsvRows.slice(0, 10).map((r, i) => (
                      <tr key={i}>
                        <td className="p-2.5 font-medium text-[#0F172A]">{r.college_name}</td>
                        <td className="p-2.5">{r.city}</td>
                        <td className="p-2.5">{r.branch}</td>
                        <td className="p-2.5">{r.category}</td>
                        <td className="p-2.5">{r.seat_type}</td>
                        <td className="p-2.5 font-bold text-[#1D4ED8]">{r.closing_percentile}</td>
                        <td className="p-2.5">{r.year_label}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="academic-card p-6 space-y-3">
            <h3 className="text-base font-bold text-[#0F172A]">
              Recent Cutoff Entries (Showing {cutoffs.length} of {cutoffTotal})
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-[#E2E8F0] text-[#475569] uppercase">
                  <tr>
                    <th className="p-3">College</th>
                    <th className="p-3">Branch</th>
                    <th className="p-3">Category / Seat</th>
                    <th className="p-3">Closing %ile</th>
                    <th className="p-3">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {cutoffs.map((c) => (
                    <tr key={c.id}>
                      <td className="p-3 font-semibold text-[#0F172A]">
                        {c.college_name} ({c.city})
                      </td>
                      <td className="p-3">{c.branch}</td>
                      <td className="p-3">
                        {c.category} / {c.seat_type}
                      </td>
                      <td className="p-3 font-bold text-[#1D4ED8]">{c.closing_percentile}%</td>
                      <td className="p-3">
                        <button
                          type="button"
                          onClick={() => handleDeleteCutoff(c.id)}
                          className="text-red-600 hover:underline font-semibold"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: STUDENT BOOKINGS */}
      {activeTab === 'bookings' && (
        <div className="academic-card p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#0F172A]">
            Mentorship &amp; Counseling Leads ({bookings.length})
          </h2>

          {bookings.length === 0 ? (
            <p className="text-sm text-[#475569]">No student bookings received yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-[#E2E8F0] text-xs uppercase text-[#475569]">
                    <th className="p-3">Student</th>
                    <th className="p-3">Contact</th>
                    <th className="p-3">Target &amp; Score</th>
                    <th className="p-3">Selected Plan</th>
                    <th className="p-3">Message</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {bookings.map((b) => (
                    <tr key={b.id} className="hover:bg-slate-50/60">
                      <td className="p-3 font-semibold text-[#0F172A]">{b.student_name}</td>
                      <td className="p-3 text-xs text-[#475569]">
                        <p>{b.phone}</p>
                        <p>{b.email}</p>
                      </td>
                      <td className="p-3 text-xs">
                        <p className="font-semibold text-[#0F172A]">{b.exam_target}</p>
                        <p className="text-[#475569]">{b.percentile_or_score || '—'}</p>
                      </td>
                      <td className="p-3 text-xs font-semibold text-[#1D4ED8]">
                        {b.selected_plan}
                      </td>
                      <td className="p-3 text-xs text-[#475569] max-w-xs">
                        {b.message || '—'}
                      </td>
                      <td className="p-3">
                        <select
                          value={b.status}
                          onChange={(e) => handleBookingStatusChange(b.id, e.target.value)}
                          className="px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] text-xs font-semibold bg-white"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Enrolled">Enrolled</option>
                          <option value="Closed">Closed</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
