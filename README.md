# punchcard-md

[![CI](https://github.com/isatimur/punchcard-md/actions/workflows/ci.yml/badge.svg)](https://github.com/isatimur/punchcard-md/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Release](https://img.shields.io/github/v/release/isatimur/punchcard-md)](https://github.com/isatimur/punchcard-md/releases)
[![Website](https://img.shields.io/badge/site-isatimur.github.io-a8231b)](https://isatimur.github.io/punchcard-md/)

Give your agent your reward, get loyalty punch cards to print and cut.

![A printed A4 sheet of eight kraft loyalty cards with crop marks](site/shots/sheet.jpg)

punchcard-md is an agent skill for Claude Code, Cursor, Codex and other coding agents, with a zero-dependency Node CLI. Website: https://isatimur.github.io/punchcard-md/

## What it does

- Turns a reward rule into a small JSON file, and the JSON into sheets of loyalty cards.
- Prints cards on A4 or US Letter with a 3 mm bleed and crop marks at every corner.
- Pairs each front page with a back page. Print double-sided and flip on the long edge: each back sits behind its front.
- Numbers every card with a serial, with a prefix and a start number you choose.
- Ships eight stamp icons and five themes, each with its own type and look.
- Escapes all user text, and sets right-to-left pages for Arabic, Hebrew, Persian and Urdu.
- Runs on Node 20 or newer with no dependencies. Playwright is optional, for PDF export.

## Install

Claude Code:

```text
/plugin marketplace add isatimur/punchcard-md
/plugin install punchcard-md@punchcard-md
```

Cursor, Codex and other agents ([skills.sh](https://skills.sh)):

```bash
npx skills add isatimur/punchcard-md
```

Command line (Node 20 or newer):

```bash
npx github:isatimur/punchcard-md render cards.json --out cards.html
```

## Ask your agent

> Make 200 punch cards for my coffee shop. Buy seven, the eighth is free. Use a coffee cup.

The skill will:

1. Ask for the details it does not have yet.
2. Write a small JSON file and validate it.
3. Show your cards in every theme, so you can pick one.
4. Render the sheets and open them for you to print.

The skill never invents your prices, your address or your reward.

## Themes

![roast: kraft paper, oxblood ink, heavy serif](site/shots/roast.jpg)

| Theme | Look |
| --- | --- |
| `roast` | Kraft paper, oxblood ink, a soft heavy serif. |
| `neon` | Mint card, hard black outlines, hot pink stamps. |
| `noir` | Charcoal card, gold hairlines, spaced capitals. |
| `riso` | Blue and fluorescent pink, off register, halftone dots. |
| `botanic` | Sage card, an arched frame, forest ink. |

More in [skills/punchcard-md/references/themes.md](skills/punchcard-md/references/themes.md).

## Use the CLI

From a clone, run `node cli/punchcard-md.mjs <command>`.

```text
punchcard-md validate <cards.json>
punchcard-md render   <cards.json> [--theme <id>] [--paper a4|letter] [--size business|credit|square] [--out cards.html]
punchcard-md preview  <cards.json> [--themes a,b] [--out previews.html]
punchcard-md pdf      <cards.html> [--out cards.pdf]    # only when Playwright is installed
punchcard-md themes
```

The input format is in [skills/punchcard-md/references/schema.md](skills/punchcard-md/references/schema.md) and [schema/punchcard-md.schema.json](schema/punchcard-md.schema.json). The examples in [examples/](examples/) are fictional.

## Develop

Run `npm install` once. It fetches [skill-kit](https://github.com/isatimur/skill-kit), which runs the checks below.

```bash
npm test             # engine, XSS, CLI and repo tests (node --test)
npm run check        # manifests, versions, layout, site links, npm pack contents
npm run print-check  # every example x theme x paper prints the right pages, backs mirrored (needs Playwright)
npm run site         # rebuild site/examples, site/shots and the sitemap (needs Playwright)
npm run og           # rebuild og.png, the favicons and the plugin icon (needs Playwright)
npm run shots        # screenshot the site at 1440, 768 and 390 px (needs Playwright)
```

Set `PLAYWRIGHT_PATH` if Playwright is installed where Node cannot find it. See [CONTRIBUTING.md](CONTRIBUTING.md).

## More agent skills

[presentation-md](https://github.com/isatimur/presentation-md) (slide decks), [menu-md](https://github.com/isatimur/menu-md) (menus), [invoice-md](https://github.com/isatimur/invoice-md) (invoices) and [certificate-md](https://github.com/isatimur/certificate-md) (certificates).

## License

MIT. See [LICENSE](LICENSE). Report security problems in private, as [SECURITY.md](SECURITY.md) explains.
