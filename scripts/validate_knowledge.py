#!/usr/bin/env python3
"""
Validation documentaire BAMA SEED Knowledge
Vérifie la présence des 33 fiches Markdown, entrées MANIFEST, associations vignettes.
"""
import os
import json
from pathlib import Path

def main():
    base = Path("knowledge")
    md_files = list(base.rglob("*.md"))
    print(f"Fichiers Markdown trouvés : {len(md_files)}")
    # Vérifications basiques
    manifest_path = base / "MANIFEST.json"
    if manifest_path.exists():
        with open(manifest_path) as f:
            manifest = json.load(f)
        print(f"Entrées MANIFEST : {len(manifest.get('documents', []))}")
    else:
        print("MANIFEST.json manquant")
    print("Validation partielle terminée — à compléter pour 33/33.")

if __name__ == "__main__":
    main()
