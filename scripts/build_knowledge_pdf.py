#!/usr/bin/env python3
"""
BAMA SEED Knowledge PDF Factory
Convertit les fiches Markdown en PDF institutionnels avec ReportLab.
Identité : BAMA SEED — Made in Morocco — Since 2017
Ne génère pas de logo de remplacement.
"""
import os
import sys
from pathlib import Path
from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Image, PageBreak
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import cm
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY

def build_pdf(md_path, pdf_path, vignette_path=None):
    doc = SimpleDocTemplate(str(pdf_path), pagesize=A4,
                            rightMargin=2*cm, leftMargin=2*cm,
                            topMargin=2*cm, bottomMargin=2*cm)
    styles = getSampleStyleSheet()
    title_style = ParagraphStyle('Title', parent=styles['Heading1'], alignment=TA_CENTER, fontSize=16, spaceAfter=12)
    body_style = ParagraphStyle('Body', parent=styles['Normal'], alignment=TA_JUSTIFY, fontSize=10, leading=14)
    footer_style = ParagraphStyle('Footer', parent=styles['Normal'], alignment=TA_CENTER, fontSize=8, textColor='gray')

    story = []
    story.append(Paragraph("BAMA SEED", title_style))
    story.append(Paragraph("Made in Morocco — Since 2017", footer_style))
    story.append(Spacer(1, 0.5*cm))

    if vignette_path and os.path.exists(vignette_path):
        try:
            img = Image(vignette_path, width=8*cm, height=8*cm)
            story.append(img)
            story.append(Spacer(1, 0.5*cm))
        except Exception:
            pass

    with open(md_path, 'r', encoding='utf-8') as f:
        content = f.read()
    for line in content.split('\n'):
        if line.strip():
            story.append(Paragraph(line.replace('**', '<b>').replace('**', '</b>'), body_style))
            story.append(Spacer(1, 0.2*cm))

    story.append(Spacer(1, 1*cm))
    story.append(Paragraph("BAMA SEED — Made in Morocco — Since 2017", footer_style))
    doc.build(story)
    print(f"PDF généré : {pdf_path}")

if __name__ == "__main__":
    print("BAMA SEED Knowledge PDF Factory — V1.0")
    print("Utilisation : python scripts/build_knowledge_pdf.py <md_path> <pdf_path> [vignette]")
