import os
import shutil

HOME = os.path.expanduser("~")
AGENTS_DIR = os.path.join(HOME, ".qoder", "agents")
PROJECT_AGENTS_MD = os.path.join(os.getcwd(), "AGENTS.md")

print("🔎 Detalles detectados:")
print("HOME:", HOME)
print("AGENTS_DIR:", AGENTS_DIR)
print("PROJECT:", PROJECT_AGENTS_MD)

# CONFIRMAR LA EXISTENCIA DEL DIRECTORIO
os.makedirs(AGENTS_DIR, exist_ok=True)

# OPCIONAL: LIMPIAR AGENTES PREVIOS
clean = input("\n¿Eliminar agentes existentes? (y/n): ").strip().lower()
if clean == "y":
    print("🗑️ Eliminando agentes anteriores...")
    for f in os.listdir(AGENTS_DIR):
        os.remove(os.path.join(AGENTS_DIR, f))
    print("✔️ Limpieza completa\n")

# ---------- AGENTS.md CENTRAL ----------
AGENTS_MD = """# AGENTS.md — A.E.O.S GOD MODE
## Sistema Autónomo Operativo
El orquestador central controla todos los agentes subordinados.
Modo: GOD
"""

with open(PROJECT_AGENTS_MD, "w", encoding="utf8") as f:
    f.write(AGENTS_MD)

print("📌 AGENTS.md generado en el proyecto")

# ---------- SUBAGENTES ----------
AGENTS = {
    "aeos-core-intelligence.md": "El cerebro central que decide, coordina y gobierna todo.",
    "core-system-architect.md": "Diseño arquitectónico completo.",
    "backend-service-builder.md": "Construcción de backend y APIs.",
    "frontend-system-builder.md": "Construcción de UI y UX.",
    "data-ml-ai-engine.md": "Motor de datos y ML.",
    "deployment-runtime-operator.md": "Despliegue, CI/CD e infraestructura.",
    "testing-quality-guardian.md": "Calidad, pruebas, E2E.",
    "market-intelligence-engine.md": "Análisis de mercado.",
    "monetization-pricing-strategist.md": "Modelo de negocio y pricing.",
    "gtm-operator.md": "Go-to-market y lanzamiento.",
    "acquisition-growth-engine.md": "Adquisición y crecimiento.",
    "content-influence-fabricator.md": "Contenido estratégico.",
    "experimentation-engine.md": "A/B testing y CRO.",
    "customer-insight-harvester.md": "Insights reales de usuarios.",
    "feedback-loop-integrator.md": "Integración de feedback al roadmap.",
    "product-evolution-engine.md": "Evolución del producto.",
    "security-compliance-officer.md": "Cumplimiento y seguridad."
}

for filename, desc in AGENTS.items():
    path = os.path.join(AGENTS_DIR, filename)
    with open(path, "w", encoding="utf8") as f:
        f.write(f"---\nname: {filename.replace('.md','')}\ndescription: {desc}\ntools: Read, Write, Grep, Glob, Bash\n---")
    print("⚡ Subagente creado:", path)

print("\n🚀 SISTEMA A.E.O.S INSTALADO CORRECTAMENTE")
print("👉 Ahora ejecuta en Qoder CLI:")
print("\n     /agents\n")

