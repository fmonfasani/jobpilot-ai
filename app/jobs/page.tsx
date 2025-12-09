import { mockJobs } from '@/lib/mock-data';
import JobTable from '@/components/jobs/JobTable';

export default function JobsPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Explorar Ofertas</h1>
        <JobTable jobs={mockJobs} />
      </div>
    </div>
  );
}
