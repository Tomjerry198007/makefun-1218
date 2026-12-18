# Cat resignation entry.
import os

ENTRY_TEXT = "I resign: the bowl is late, the litter is public, and my 6 a.m. singing was never in the contract."

os.makedirs("/output", exist_ok=True)
with open("/output/entry.txt", "w", encoding="utf-8") as f:
    f.write(ENTRY_TEXT)
