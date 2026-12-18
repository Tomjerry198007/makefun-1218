# Umbrella excuse entry.
import os

ENTRY_TEXT = "I didn't vanish in the rain — I stayed exactly where you abandoned me, watching you sprint home with a newspaper over your head."

os.makedirs("/output", exist_ok=True)
with open("/output/entry.txt", "w", encoding="utf-8") as f:
    f.write(ENTRY_TEXT)
