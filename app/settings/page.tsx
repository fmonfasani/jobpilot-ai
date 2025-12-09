export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Preferencias</h1>
        
        <div className="bg-white rounded-lg shadow p-8">
          <div className="mb-6">
            <label className="block font-semibold mb-2">Ubicación preferida</label>
            <input type="text" placeholder="Buenos Aires, Argentina" 
              className="w-full border rounded px-4 py-2" />
          </div>

          <div className="mb-6">
            <label className="block font-semibold mb-2">Rango salarial (USD/mes)</label>
            <div className="flex gap-4">
              <input type="number" placeholder="Min" className="w-1/2 border rounded px-4 py-2" />
              <input type="number" placeholder="Max" className="w-1/2 border rounded px-4 py-2" />
            </div>
          </div>

          <div className="mb-6">
            <label className="block font-semibold mb-2">Stack principal</label>
            <div className="grid grid-cols-3 gap-2">
              {['React', 'Node.js', 'Python', 'FastAPI', 'TypeScript', 'PostgreSQL'].map(tech => (
                <label key={tech} className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  {tech}
                </label>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <label className="block font-semibold mb-2">Tipo de rol</label>
            <div className="space-y-2">
              {['Frontend', 'Backend', 'Full-Stack', 'AI/ML', 'MLOps'].map(role => (
                <label key={role} className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  {role}
                </label>
              ))}
            </div>
          </div>

          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
            Guardar preferencias
          </button>
        </div>
      </div>
    </div>
  );
}
