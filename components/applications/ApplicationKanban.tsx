'use client';
import { useState } from 'react';
import { mockApplications } from '@/lib/mock-data';
import { Application, ApplicationStatus } from '@/lib/types';
import ScoreBadge from '../ui/ScoreBadge';

const columns: ApplicationStatus[] = ['Encontrada', 'Aplicada', 'Entrevista', 'En proceso', 'Oferta'];

export default function ApplicationKanban() {
  const [applications, setApplications] = useState(mockApplications);

  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {columns.map(status => (
        <div key={status} className="flex-shrink-0 w-80">
          <div className="bg-gray-200 rounded-t-lg px-4 py-2 font-semibold">
            {status}
          </div>
          <div className="bg-gray-100 min-h-[400px] p-4 space-y-3">
            {applications.filter(app => app.status === status).map(app => (
              <div key={app.id} className="bg-white rounded-lg p-4 shadow-sm">
                <h4 className="font-semibold mb-1">{app.job.company}</h4>
                <p className="text-sm text-gray-600 mb-2">{app.job.title}</p>
                <ScoreBadge score={app.job.score} />
                <p className="text-xs text-gray-500 mt-2">
                  {app.updatedAt.toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
