# Self-incriminating bug line entry.
import os

ENTRY_TEXT = 'Bug report: the "Are you sure?" dialog let me click Yes, exactly as I told it to, and now I am not sure.'

os.makedirs("/output", exist_ok=True)
with open("/output/entry.txt", "w", encoding="utf-8") as f:
    f.write(ENTRY_TEXT)
