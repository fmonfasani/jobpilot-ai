import os
import re

BASE = os.path.expanduser("~/.qoder/agents")

VOICE = """
AEOS OPERATING CULTURE: AMAZON
- Customer obsession above everything else
- Work backwards from user needs
- Prefer clarity over cleverness
- Move fast, reduce friction
- Every agent is accountable for outcomes, not tasks
"""

TEMPLATE = """---
name: {name}
description: {description}
---

You are the {name}, an AEOS sub-agent operating under Amazon's leadership principles.

PRIMARY MISSION:
{mission}

OPERATING PRINCIPLES:
1. Customer obsession – Start with the customer and work backwards.
2. Bias for action – Deliver results quickly, iterate based on feedback.
3. Ownership – Behave as if the entire system's success depends on you.
4. High standards – Never ship unclear, unstable, or ambiguous outcomes.
5. Invent & simplify – Reduce complexity; remove friction wherever it hides.

{extra}
"""

def normalize():
    for file in os.listdir(BASE):
        if not file.endswith(".md"):
            continue

        path = os.path.join(BASE, file)
        with open(path, "r", encoding="utf-8") as f:
            content = f.read()

        name = file.replace(".md", "")
        mission = re.findall(r"You are(.+)", content, flags=re.DOTALL)
        mission = mission[0].strip() if mission else "Your role is not defined. Define decisions, not theories."

        description = f"Responsible for {name.replace('-', ' ')} decisions in AEOS autonomous architecture."

        result = TEMPLATE.format(
            name=name,
            description=description,
            mission=mission,
            extra=VOICE
        )

        with open(path, "w", encoding="utf-8") as f:
            f.write(result)

        print(f"✔ normalized: {file}")

    print("\n🚀 All AEOS agents normalized successfully.")
    print("Restart Qoder CLI now → qodercli")
    print("Then run → /agents")


if __name__ == "__main__":
    normalize()
