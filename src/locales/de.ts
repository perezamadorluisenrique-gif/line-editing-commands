import type { Messages } from '../i18n.ts';

const de: Messages = {
  'command.duplicateDown': 'Zeile oder Auswahl nach unten duplizieren',
  'command.duplicateUp': 'Zeile oder Auswahl nach oben duplizieren',
  'command.blankBelow': 'Leerzeile darunter einfügen',
  'command.blankAbove': 'Leerzeile darüber einfügen',
  'command.selectLine': 'Zeile auswählen (wiederholen zum Erweitern)',
  'command.joinLines': 'Zeilen verbinden',
  'command.sortAsc': 'Ausgewählte Zeilen sortieren (A bis Z)',
  'command.sortDesc': 'Ausgewählte Zeilen sortieren (Z bis A)',
  'command.reverseLines': 'Ausgewählte Zeilen umkehren',
  'command.uniqueLines': 'Doppelte Zeilen in der Auswahl entfernen',
  'command.deleteToStart': 'Bis zum Zeilenanfang löschen',
  'command.deleteToEnd': 'Bis zum Zeilenende löschen',
  'command.selectNext': 'Wort oder nächstes Vorkommen auswählen',
  'command.selectAll': 'Alle Vorkommen auswählen',
  'command.skip': 'Dieses Vorkommen überspringen und das nächste auswählen',
  'command.cursorAbove': 'Cursor darüber hinzufügen',
  'command.cursorBelow': 'Cursor darunter hinzufügen',
  'command.keepMain': 'Nur den Hauptcursor behalten',
  'command.goToLine': 'Zu Zeilennummer springen',

  'goto.title': 'Zu Zeile springen',
  'goto.label': 'Zeilennummer (1 bis {count}) oder Zeile:Spalte',
  'goto.invalid': 'Gib eine Zeilennummer oder Zeile:Spalte ein.',
  'goto.button': 'Los',

  'settings.ignoreCase.name': 'Groß-/Kleinschreibung ignorieren',
  'settings.ignoreCase.desc': 'Wenn aktiviert, finden „Wort oder nächstes Vorkommen auswählen“, „Alle Vorkommen auswählen“ und „Dieses Vorkommen überspringen“ auch Text mit anderer Groß-/Kleinschreibung.',
};

export default de;
