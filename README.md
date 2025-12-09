# JobPilot AI

Tu copiloto de IA para automatizar la búsqueda de trabajo en tecnología.

## Stack

- Next.js 14 (App Router)
- TypeScript
- TailwindCSS
- React

## Setup
```bash
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000)

## Estructura
```
app/
  dashboard/      - Panel principal con métricas
  jobs/          - Explorador y detalle de ofertas
  applications/  - Kanban de postulaciones
  settings/      - Preferencias del usuario
components/
  ui/           - Componentes reutilizables
  jobs/         - Componentes de ofertas
  applications/ - Componentes de postulaciones
lib/
  types.ts      - Definiciones TypeScript
  mock-data.ts  - Datos de prueba
```

## Próximos pasos

1. Conectar SerpAPI / scrapers
2. Integrar IA para análisis de ofertas
3. Backend con API REST/GraphQL
4. Autenticación
