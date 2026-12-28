import type { Messages } from '../i18n.ts';

const ja: Messages = {
  'command.duplicateDown': '行または選択範囲を下に複製',
  'command.duplicateUp': '行または選択範囲を上に複製',
  'command.blankBelow': '下に空行を挿入',
  'command.blankAbove': '上に空行を挿入',
  'command.selectLine': '行を選択（繰り返すと拡張）',
  'command.joinLines': '行を結合',
  'command.sortAsc': '選択した行を並べ替え（A から Z）',
  'command.sortDesc': '選択した行を並べ替え（Z から A）',
  'command.reverseLines': '選択した行を逆順にする',
  'command.uniqueLines': '選択範囲の重複行を削除',
  'command.deleteToStart': '行頭まで削除',
  'command.deleteToEnd': '行末まで削除',
  'command.selectNext': '単語または次の一致を選択',
  'command.selectAll': 'すべての一致を選択',
  'command.skip': 'この一致をスキップして次を選択',
  'command.cursorAbove': '上にカーソルを追加',
  'command.cursorBelow': '下にカーソルを追加',
  'command.keepMain': 'メインのカーソルだけを残す',
  'command.goToLine': '行番号へ移動',

  'goto.title': '行へ移動',
  'goto.label': '行番号（1 から {count}）、または 行:列',
  'goto.invalid': '行番号、または 行:列 を入力してください。',
  'goto.button': '移動',

  'settings.ignoreCase.name': '大文字と小文字を区別しない',
  'settings.ignoreCase.desc': 'オンにすると、「単語または次の一致を選択」「すべての一致を選択」「この一致をスキップ」は大文字と小文字が異なるテキストにも一致します。',
};

export default ja;
