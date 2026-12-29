# Line Editing Commands

The line shortcuts you miss from VS Code: duplicate and sort lines, select the next match, and type in several places at once.

[![Install free](https://raw.githubusercontent.com/perezamadorluisenrique-gif/line-editing-commands/main/docs/install-free.svg)](https://obsidian.md/plugins?id=line-editing-commands)

![Three selected lines are sorted, a line is duplicated, and the same words in three lines are selected one after another and replaced at once](https://raw.githubusercontent.com/perezamadorluisenrique-gif/line-editing-commands/main/docs/cover.gif)

**Start here:** open the command palette and type `line`. To use them from the keyboard, go to **Settings → Hotkeys**, search for "Line Editing Commands" and set the ones you want:

| Command | Suggestion |
|---|---|
| Duplicate line down / up | `Ctrl+Shift+D` / `Ctrl+Alt+Shift+D` |
| Join lines | `Ctrl+J` |
| Select line | `Ctrl+L` |
| Go to line number | `Ctrl+G` |
| Select word or next occurrence | `Ctrl+D` |
| Select all occurrences | `Ctrl+Shift+L` |
| Skip this occurrence and select the next | `Ctrl+Alt+D` |
| Add cursor above / below | `Ctrl+Alt+Up` / `Ctrl+Alt+Down` |
| Keep only the main cursor | `Ctrl+Alt+Shift+M` |

## Why this one

- **Only what Obsidian lacks.** Swapping lines and toggling lists are already built in, so they are not here again.
- **Several cursors, one undo.** Every command works at all your cursors at once, and a single undo reverts it.
- **It takes none of your keys.** No default hotkeys, so nothing clashes.
- **Private.** No network requests. It touches only the lines you point at.

Free and open source, on desktop and mobile.

By the same author: [35 more free plugins](https://perezamadorluisenrique-gif.github.io/catalog/) and [a small shop](https://plugins.bolsterfy.com/obsidian-plugins?ref=readme-top-line-editing-commands).

## Commands

| Command | What it does |
|---|---|
| Duplicate line or selection down / up | Copies the selected lines (or the line with the cursor) below or above. Down moves your selection to the copy; up keeps it on the upper copy. |
| Insert blank line below / above | Adds an empty line next to the cursor's line, keeping its indentation, and puts the cursor on it. |
| Select line (repeat to extend) | Selects the whole line. Run it again to add the next line. |
| Join lines | Joins the cursor's line with the next one, or all selected lines, with a single space. The indentation of each joined line is dropped; empty lines are skipped. |
| Sort selected lines (A to Z) / (Z to A) | Sorts the selected lines. Ignores case and compares numbers by value, so `item2` comes before `item10`. |
| Reverse selected lines | Reverses the order of the selected lines. |
| Remove duplicate lines in selection | Keeps the first of each repeated line. |
| Delete to line start / end | Deletes from the cursor to the start or end of its line. It works from the cursor position (the end of a selection that was dragged), so a selection itself is not deleted. |
| Select word or next occurrence | With no selection, selects the word at each cursor. With a selection, adds the next place with the same text (wrapping around the note; letter case must match unless you turn on **Ignore letter case**) as a new selection and scrolls to it. Repeat to keep adding. |
| Select all occurrences | Selects every occurrence of the selected text, or of the word at the cursor. |
| Skip this occurrence and select the next | Swaps the selection you added last for the next occurrence. |
| Add cursor above / below | Adds a cursor on the line above or below each cursor, at the same column (or at the end of a shorter line). |
| Keep only the main cursor | Drops every other cursor and selection. |
| Go to line number | Opens a small window. Type `42` or `42:7` (line and column). A number past the end goes to the last line. |

The cursor commands only move selections; they never change the note. Letters of any script count as word characters, as do digits and `_`.

Sort, reverse and remove-duplicates need a selection that spans more than one line; they never touch a single line. A selection that ends at the very start of a line does not include that line. Where several cursors share a line, that line is edited once.

There are no default hotkeys, so nothing clashes with your own; suggestions are at the top of this page.

## Notes

- Nothing is sent over the network and the only setting is **Ignore letter case** for matching.
- It works in the editor only (Source mode and Live Preview), on desktop and mobile.

## More plugins by Siulved54

Free, like this one:

- **[Text Case and Cleanup](https://obsidian.md/plugins?id=text-format)**: Change case, make camelCase or slugs, sort lines and remove duplicates, and repair text pasted out of a PDF, without touching code or URLs.
- **[Hybrid Line Numbers](https://obsidian.md/plugins?id=hybrid-line-numbers)**: Relative and hybrid line numbers for Vim-style jumps, where a folded section counts as one line.
- **[Vim Config](https://obsidian.md/plugins?id=vim-config)**: Loads a vimrc-style file from your vault so your key mappings and editor commands are ready when vim mode starts.

[All 36 free plugins, with demos](https://perezamadorluisenrique-gif.github.io/catalog/)

### The shop

[![Visit the shop](https://raw.githubusercontent.com/perezamadorluisenrique-gif/line-editing-commands/main/docs/shop.svg)](https://plugins.bolsterfy.com/obsidian-plugins?ref=readme-line-editing-commands)

Line Editing Commands is free and complete: it has no paid version. The shop sells optional extras for some of my other plugins, one payment each, no subscription. [Book Studio Pro](https://plugins.bolsterfy.com/plugins/book-studio-pro?ref=readme-line-editing-commands) lays out a book ready to print, [Update Radar Pro](https://plugins.bolsterfy.com/plugins/update-radar-pro?ref=readme-line-editing-commands) takes your plugins back to a day that worked, and there are ready-made vaults for [a book](https://plugins.bolsterfy.com/plugins/kdp-book-vault?ref=readme-line-editing-commands) or [a thesis](https://plugins.bolsterfy.com/plugins/thesis-report-vault?ref=readme-line-editing-commands).

The settings tab ends with a short version of this list. It is fixed text: it loads nothing and sends nothing.

Follow new plugins and updates on X: [@luenpereza](https://x.com/luenpereza)

## Languages

**Interface languages:** English, 简体中文, 日本語, 한국어, Español, Deutsch, Français, Português (Brasil) and Русский, following Obsidian's language setting. A translation that reads wrong? [Open an issue](https://github.com/perezamadorluisenrique-gif/line-editing-commands/issues/new/choose) with the text and what it should say.

## Installation

In Obsidian, open **Settings → Community plugins → Browse** and search for "Line Editing Commands".
