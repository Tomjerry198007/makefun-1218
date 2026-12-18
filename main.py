# Cold-email subject formula entry.
import os

ENTRY_TEXT = "Formula: [Name], [specific result] for [Company] without [pain]? Example: Maya, 20% fewer returns for Northwind without extra staff?"

os.makedirs("/output", exist_ok=True)
with open("/output/entry.txt", "w", encoding="utf-8") as f:
    f.write(ENTRY_TEXT)
