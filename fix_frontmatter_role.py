import os

root = os.path.expanduser("~/.qoder/agents")
for file in os.listdir(root):
    path = os.path.join(root, file)
    if not path.endswith(".md"):
        continue

    with open(path, "r", encoding="utf8") as f:
        content = f.read()

    if "role:" not in content.split("---")[1]:
        parts = content.split("---")
        header = parts[1].strip()
        body = parts[2]

        header += "\nrole: agent"

        new_content = f"---\n{header}\n---{body}"

        with open(path, "w", encoding="utf8") as f:
            f.write(new_content)

        print("⚡ Fixed:", file)

print("🚀 Roles agregados correctamente. Reinicia Qoder CLI.")
