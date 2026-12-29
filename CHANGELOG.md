# Changelog

The release workflow uses the section named after the version being released
as the release description, so every version needs one. `npm version <x.y.z>`
renames the `Unreleased` heading below to that version.

## 0.4.1

- Settings: a last row in the list of other plugins opens my shop. This plugin stays free and has no paid version.

## 0.4.0

- New setting **Ignore letter case** (off by default): "Select word or next occurrence", "Select all occurrences" and "Skip this occurrence" also match text written with different capital letters.

## 0.3.1

- Settings: a short "More plugins" row lists other free plugins by the same author.

## 0.3.0

- The interface is translated into Chinese, Japanese, Korean, Spanish, German, French, Brazilian Portuguese and Russian, following Obsidian's language setting.

## 0.2.1

- “Join lines” with a cursor on each of the last two lines now joins the one above.
- After “Sort” or “Reverse” moves an empty line to the end of the block, running the command again works on the same lines.

## 0.2.0

- Multiple cursors the way code editors do them: select word or next occurrence, select all occurrences, skip an occurrence, add cursor above or below, and keep only the main cursor. They only move selections and never change your note.

## 0.1.1

- Rebuilt from the public repository so the build provenance attestation of main.js verifies.

## 0.1.0

- First release: duplicate lines up and down, insert blank lines, select line, join lines, sort, reverse and de-duplicate selected lines, delete to line start or end, and go to line number. All multi-cursor aware, one undo step each.
