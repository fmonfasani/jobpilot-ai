import os
import shutil

BASE = os.path.expanduser("~/.qoder/agents")

# Agentes que se mantienen pero renombrados
RENAMES = {
    "multitenant-backend-architect.md": "core-api-architect.md",
    "auth-backend-specialist.md": "auth-user-access.md",
    "ui-library-builder.md": "frontend-system-builder.md",
    "frontend-analyzer.md": "frontend-system-builder.md",  # merge
    "database-optimizer.md": "data-engine.md",
    "saas-deploy-automator.md": "deployment-runtime-operator.md",
    "notification-engine.md": "user-engagement-engine.md",
    "analytics-tracker.md": "growth-analytics-engine.md",
    "mp-payment-orchestrator.md": "payment-flow-orchestrator.md",
    "ai-feature-builder.md": "ai-expansion-layer.md",
    "ab-tester.md": "experiment-engine.md"
}

# Agentes que deben eliminarse
DELETE = [
    "api-designer.md",
    "fullstack-integrator.md",
    "landing-generator.md",
    "saas-landing-optimizer.md",
    "python-code-auditor.md",
    "security-auditor.md",
    "tech-docs-writer.md",
    "onboarding-flow.md",
    "api-discovery-qa-fixer.md"
]

def delete_agents():
    for f in DELETE:
        path = os.path.join(BASE, f)
        if os.path.exists(path):
            os.remove(path)
            print(f"🗑️ Deleted: {f}")

def rename_agents():
    for old, new in RENAMES.items():
        old_path = os.path.join(BASE, old)
        new_path = os.path.join(BASE, new)

        if os.path.exists(old_path):
            # If merge: delete old if exists and dest exists
            if os.path.exists(new_path):
                os.remove(old_path)
                print(f"🔄 Merged and removed duplicate: {old}")
            else:
                os.rename(old_path, new_path)
                print(f"✏️ Renamed: {old} → {new}")

def run():
    print("🚀 Starting Qoder Agents Refactoring...")
    delete_agents()
    rename_agents()
    print("\n✨ Done! Your agents are now clean, hierarchical and efficient.")

if __name__ == "__main__":
    run()

