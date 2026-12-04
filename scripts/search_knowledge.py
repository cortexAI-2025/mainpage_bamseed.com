#!/usr/bin/env python3
"""
Moteur de recherche documentaire locale BAMA SEED
Indépendant de tout fournisseur LLM. Recherche textuelle, par ID, mots-clés, statut.
"""
import os
import re
from pathlib import Path

def search(query, base="knowledge"):
    results = []
    for md in Path(base).rglob("*.md"):
        try:
            content = md.read_text(encoding="utf-8")
            if query.lower() in content.lower():
                results.append(str(md))
        except Exception:
            pass
    return results

if __name__ == "__main__":
    import sys
    q = sys.argv[1] if len(sys.argv) > 1 else "Kif Ketama"
    print(f"Recherche : {q}")
    for r in search(q):
        print(r)
