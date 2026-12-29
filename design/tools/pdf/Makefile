# Renders the spec and the log to PDF. Run `make` here, or let the post-commit hook.
# Requires pandoc and typst (brew install pandoc typst).
# spec-log.pdf holds both in one document, so that every citation is a link inside
# it. spec.pdf and log.pdf hold one each, and link only what they contain. The
# styling, the Julia grammar and the theme are copies of the core's
# `Redstone.jl/design/tools/pdf`.

STYLE = pdf.yaml citations.lua tablewidths.lua style.typ julia.sublime-syntax redstone.tmTheme Makefile
PANDOC = pandoc -d pdf.yaml --pdf-engine-opt=--input=theme=redstone.tmTheme

pdf: ../../spec-log.pdf ../../spec.pdf ../../log.pdf

../../spec-log.pdf: ../../spec.md ../../log.md $(STYLE)
	$(PANDOC) ../../spec.md ../../log.md -o $@

../../%.pdf: ../../%.md $(STYLE)
	$(PANDOC) $< -o $@

.PHONY: pdf
