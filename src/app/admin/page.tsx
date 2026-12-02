import { isAdminAuthenticated } from '@/lib/admin-auth';
import AdminDashboardClient from '@/components/AdminDashboardClient';
import { ShieldCheck } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default function AdminPage() {
  const authenticated = isAdminAuthenticated();

  return (
    <div className="space-y-8 pb-12">
      <section
        className="text-white py-10 px-4 sm:px-6 lg:px-8"
        style={{
          background: 'linear-gradient(135deg, #0B1F3A 0%, #1E3A8A 55%, #2563EB 100%)',
        }}
      >
        <div className="max-w-7xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Protected Content &amp; Leads Management</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            MahaSci Hub — Admin Console
          </h1>
          <p className="text-sm text-blue-100">
            Upload study PDFs, manage colleges, bulk-import CAP cutoffs, and track mentorship
            bookings.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdminDashboardClient initiallyAuthenticated={authenticated} />
      </div>
    </div>
  );
}
