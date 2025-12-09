import Link from 'next/link';
import { mockStats, mockJobs } from '@/lib/mock-data';
import ScoreBadge from '@/components/ui/ScoreBadge';

export default function Dashboard() {
  const topMatches = mockJobs.slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
        
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-sm text-gray-600 mb-1">Ofertas hoy</div>
            <div className="text-3xl font-bold">{mockStats.jobsFoundToday}</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-sm text-gray-600 mb-1">Postulaciones activas</div>
            <div className="text-3xl font-bold">{mockStats.activeApplications}</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-sm text-gray-600 mb-1">Entrevistas</div>
            <div className="text-3xl font-bold">{mockStats.interviews}</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-sm text-gray-600 mb-1">Ofertas</div>
            <div className="text-3xl font-bold">{mockStats.offers}</div>
          </div>
        </div>

        <button className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 mb-8">
          🔍 Buscar nuevas ofertas ahora
        </button>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Top Matches</h2>
          <div className="space-y-4">
            {topMatches.map(job => (
              <Link key={job.id} href={`/jobs/${job.id}`}>
                <div className="border rounded-lg p-4 hover:bg-gray-50 cursor-pointer">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold">{job.title}</h3>
                      <p className="text-sm text-gray-600">{job.company} • {job.location}</p>
                      <p className="text-xs text-gray-500 mt-1">{job.stackBase}</p>
                    </div>
                    <ScoreBadge score={job.score} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
