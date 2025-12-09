import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 text-gray-900">
            Tu copiloto de IA para conseguir tu próximo trabajo tech
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Automatiza tu búsqueda laboral con inteligencia artificial
          </p>
          <Link 
            href="/dashboard"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Explorar tablero de oportunidades
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="text-3xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold mb-2">Conectá tus fuentes</h3>
            <p className="text-gray-600">SerpAPI, scrapers automáticos y más</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="text-3xl mb-4">🤖</div>
            <h3 className="text-xl font-semibold mb-2">IA analiza y puntúa</h3>
            <p className="text-gray-600">Cada oferta recibe un score personalizado</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="text-3xl mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-2">Seguimiento centralizado</h3>
            <p className="text-gray-600">Aplicá y trackea desde un solo lugar</p>
          </div>
        </div>
      </div>
    </div>
  );
}
