// The source of the message keys and the fallback language. Every other file in
// this folder must have exactly these keys and the same {placeholders}; the
// build fails on a missing or extra key and `tests/i18n.test.ts` checks the rest.
// Generated from obsidian-dev/tools/i18n/catalogs/<plugin>.txt by catalogs.mjs.
const en = {
  // Commands
  'command.duplicateDown': 'Duplicate line or selection down',
  'command.duplicateUp': 'Duplicate line or selection up',
  'command.blankBelow': 'Insert blank line below',
  'command.blankAbove': 'Insert blank line above',
  'command.selectLine': 'Select line (repeat to extend)',
  'command.joinLines': 'Join lines',
  'command.sortAsc': 'Sort selected lines (A to Z)',
  'command.sortDesc': 'Sort selected lines (Z to A)',
  'command.reverseLines': 'Reverse selected lines',
  'command.uniqueLines': 'Remove duplicate lines in selection',
  'command.deleteToStart': 'Delete to line start',
  'command.deleteToEnd': 'Delete to line end',
  'command.selectNext': 'Select word or next occurrence',
  'command.selectAll': 'Select all occurrences',
  'command.skip': 'Skip this occurrence and select the next',
  'command.cursorAbove': 'Add cursor above',
  'command.cursorBelow': 'Add cursor below',
  'command.keepMain': 'Keep only the main cursor',
  'command.goToLine': 'Go to line number',

  // Go to line window
  'goto.title': 'Go to line',
  'goto.label': 'Line number (1 to {count}), or line:column',
  'goto.invalid': 'Type a line number, or line:column.',
  'goto.button': 'Go',

  // Settings
  'settings.ignoreCase.name': 'Ignore letter case',
  'settings.ignoreCase.desc': 'When on, "Select word or next occurrence", "Select all occurrences" and "Skip this occurrence" also match text written with different capital letters.',
} as const;

export default en;
