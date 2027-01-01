"""Rebuild local PDF previews after updating Ziyu's resume or CV."""

from pathlib import Path
import re

import pypdfium2

site = Path(__file__).resolve().parents[1] / "docs"
page = site / "cv" / "index.html"
markup = page.read_text(encoding="utf-8")

for document, title in [("resume", "resume"), ("cv", "CV")]:
    stem = f"ziyu-li-{document}"
    folder = site / "assets" / "documents"
    images = []
    with pypdfium2.PdfDocument(folder / f"{stem}.pdf") as pdf:
        for index in range(len(pdf)):
            pdf_page = pdf[index]
            bitmap = pdf_page.render(scale=1800 / pdf_page.get_width())
            picture = bitmap.to_pil()
            filename = f"{stem}-{index+1}.webp"
            picture.save(folder / filename, quality=92)
            lazy = '' if document == "resume" and index == 0 else ' loading="lazy"'
            images.append(
                f'        <img width="{picture.width}" height="{picture.height}" '
                f'src="../assets/documents/{filename}" '
                f'alt="Ziyu Li’s {title}, page {index+1} of {len(pdf)}"{lazy}>'
            )
    pattern = rf'(?m)^        <img [^\n]+/{stem}-\d+\.webp"[^\n]*\n'
    matches = list(re.finditer(pattern, markup))
    if not matches:
        raise ValueError(f"Missing preview in {page} for {stem}")
    markup = markup[:matches[0].start()] + "\n".join(images) + "\n" + markup[matches[-1].end():]
    for old in folder.glob(f"{stem}-*.webp"):
        if old.name not in markup:
            print(f"Review unused preview before publishing: {old}")

page.write_text(markup, encoding="utf-8")
