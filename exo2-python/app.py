import os

print("Bonjour depuis Docker")

name = os.getenv("NAME", "Monde")
print(f"Hello {name}!")
