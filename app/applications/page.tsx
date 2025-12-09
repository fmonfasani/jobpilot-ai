import ApplicationKanban from '@/components/applications/ApplicationKanban';

export default function ApplicationsPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Mis Postulaciones</h1>
        <ApplicationKanban />
      </div>
    </div>
  );
}
