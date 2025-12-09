'use client';
import { Job } from '@/lib/types';
import ScoreBadge from '../ui/ScoreBadge';
import Link from 'next/link';

export default function JobTable({ jobs }: { jobs: Job[] }) {
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Título</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Empresa</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ubicación</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Modalidad</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Score</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {jobs.map(job => (
            <tr key={job.id} className="hover:bg-gray-50">
              <td className="px-6 py-4">
                <Link href={`/jobs/${job.id}`} className="text-blue-600 hover:underline font-medium">
                  {job.title}
                </Link>
              </td>
              <td className="px-6 py-4">{job.company}</td>
              <td className="px-6 py-4">{job.location}</td>
              <td className="px-6 py-4">{job.modality}</td>
              <td className="px-6 py-4"><ScoreBadge score={job.score} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
