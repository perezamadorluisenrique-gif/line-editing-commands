import type { Messages } from '../i18n.ts';

const ru: Messages = {
  'command.duplicateDown': 'Дублировать строку или выделение вниз',
  'command.duplicateUp': 'Дублировать строку или выделение вверх',
  'command.blankBelow': 'Вставить пустую строку ниже',
  'command.blankAbove': 'Вставить пустую строку выше',
  'command.selectLine': 'Выделить строку (повторите, чтобы расширить)',
  'command.joinLines': 'Объединить строки',
  'command.sortAsc': 'Сортировать выбранные строки (от А до Я)',
  'command.sortDesc': 'Сортировать выбранные строки (от Я до А)',
  'command.reverseLines': 'Перевернуть порядок выбранных строк',
  'command.uniqueLines': 'Удалить повторяющиеся строки в выделении',
  'command.deleteToStart': 'Удалить до начала строки',
  'command.deleteToEnd': 'Удалить до конца строки',
  'command.selectNext': 'Выделить слово или следующее вхождение',
  'command.selectAll': 'Выделить все вхождения',
  'command.skip': 'Пропустить это вхождение и выделить следующее',
  'command.cursorAbove': 'Добавить курсор выше',
  'command.cursorBelow': 'Добавить курсор ниже',
  'command.keepMain': 'Оставить только основной курсор',
  'command.goToLine': 'Перейти к номеру строки',

  'goto.title': 'Перейти к строке',
  'goto.label': 'Номер строки (от 1 до {count}) или строка:столбец',
  'goto.invalid': 'Введите номер строки или строка:столбец.',
  'goto.button': 'Перейти',

  'settings.ignoreCase.name': 'Не учитывать регистр',
  'settings.ignoreCase.desc': 'Если включено, команды «Выделить слово или следующее вхождение», «Выделить все вхождения» и «Пропустить это вхождение» находят и текст в другом регистре.',
};

export default ru;
