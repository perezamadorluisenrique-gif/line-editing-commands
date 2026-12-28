import type { Messages } from '../i18n.ts';

const zh: Messages = {
  'command.duplicateDown': '向下复制行或所选内容',
  'command.duplicateUp': '向上复制行或所选内容',
  'command.blankBelow': '在下方插入空行',
  'command.blankAbove': '在上方插入空行',
  'command.selectLine': '选择行（重复执行以扩展）',
  'command.joinLines': '合并行',
  'command.sortAsc': '对所选行排序（A 到 Z）',
  'command.sortDesc': '对所选行排序（Z 到 A）',
  'command.reverseLines': '反转所选行的顺序',
  'command.uniqueLines': '删除所选内容中的重复行',
  'command.deleteToStart': '删除到行首',
  'command.deleteToEnd': '删除到行尾',
  'command.selectNext': '选择单词或下一个匹配项',
  'command.selectAll': '选择所有匹配项',
  'command.skip': '跳过此匹配项并选择下一个',
  'command.cursorAbove': '在上方添加光标',
  'command.cursorBelow': '在下方添加光标',
  'command.keepMain': '仅保留主光标',
  'command.goToLine': '跳转到行号',

  'goto.title': '跳转到行',
  'goto.label': '行号（1 到 {count}），或 行:列',
  'goto.invalid': '请输入行号，或 行:列。',
  'goto.button': '跳转',

  'settings.ignoreCase.name': '忽略大小写',
  'settings.ignoreCase.desc': '开启后，“选择单词或下一个匹配项”“选择所有匹配项”和“跳过此匹配项”也会匹配大小写不同的文本。',
};

export default zh;
