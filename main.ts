import { App, Editor, EditorChange, Modal, Notice, Plugin, PluginSettingTab, Setting } from 'obsidian';

import {
  deleteToLineEdge,
  Doc,
  duplicateLines,
  Edit,
  insertBlankLine,
  joinLines,
  LineTransform,
  parseLineTarget,
  rewriteLines,
  Sel,
  selectLines,
} from './src/logic.ts';
import { t } from './src/i18n.ts';
import { addCursors, keepMain, pickMain, selectAll, selectNext, Selections, skipOccurrence } from './src/cursors.ts';
import { renderMore } from './src/more-link.ts';

type Command = (doc: Doc, sels: Sel[]) => Edit;

interface Spec {
  id: string;
  name: string;
  icon: string;
  run: Command;
}

const rewrite = (how: LineTransform): Command => (doc, sels) => rewriteLines(doc, sels, how);

const SPECS: Spec[] = [
  { id: 'duplicate-down', name: t('command.duplicateDown'), icon: 'copy-plus', run: (d, s) => duplicateLines(d, s, 'down') },
  { id: 'duplicate-up', name: t('command.duplicateUp'), icon: 'copy-plus', run: (d, s) => duplicateLines(d, s, 'up') },
  { id: 'blank-below', name: t('command.blankBelow'), icon: 'corner-down-left', run: (d, s) => insertBlankLine(d, s, 'below') },
  { id: 'blank-above', name: t('command.blankAbove'), icon: 'corner-up-left', run: (d, s) => insertBlankLine(d, s, 'above') },
  { id: 'select-line', name: t('command.selectLine'), icon: 'text-select', run: selectLines },
  { id: 'join-lines', name: t('command.joinLines'), icon: 'merge', run: joinLines },
  { id: 'sort-asc', name: t('command.sortAsc'), icon: 'arrow-down-narrow-wide', run: rewrite('sort-asc') },
  { id: 'sort-desc', name: t('command.sortDesc'), icon: 'arrow-up-wide-narrow', run: rewrite('sort-desc') },
  { id: 'reverse-lines', name: t('command.reverseLines'), icon: 'arrow-up-down', run: rewrite('reverse') },
  { id: 'unique-lines', name: t('command.uniqueLines'), icon: 'list-minus', run: rewrite('unique') },
  { id: 'delete-to-start', name: t('command.deleteToStart'), icon: 'delete', run: (d, s) => deleteToLineEdge(d, s, 'start') },
  { id: 'delete-to-end', name: t('command.deleteToEnd'), icon: 'eraser', run: (d, s) => deleteToLineEdge(d, s, 'end') },
];

function selections(editor: Editor): Sel[] {
  return editor.listSelections().map((s) => ({ anchor: editor.posToOffset(s.anchor), head: editor.posToOffset(s.head) }));
}

/** Apply an edit as one transaction, so a single undo reverts it. */
function apply(editor: Editor, edit: Edit): void {
  const changes: EditorChange[] = edit.changes.map((c) => ({
    from: editor.offsetToPos(c.from),
    to: editor.offsetToPos(c.to),
    text: c.insert,
  }));
  // Selection offsets are in the new document; convert after the change lands.
  const before = editor.getValue();
  const newText = applyToText(before, edit);
  const posIn = (off: number) => {
    const lines = newText.slice(0, off).split('\n');
    return { line: lines.length - 1, ch: lines[lines.length - 1].length };
  };
  editor.transaction({
    changes,
    selections: edit.selections.map((s) => ({ from: posIn(s.anchor), to: posIn(s.head) })),
  });
}

function applyToText(text: string, edit: Edit): string {
  let out = '';
  let at = 0;
  for (const c of edit.changes) {
    out += text.slice(at, c.from) + c.insert;
    at = c.to;
  }
  return out + text.slice(at);
}

type CursorCommand = (text: string, sels: Sel[], main: number, ignoreCase: boolean) => Selections | null;

const CURSOR_SPECS: { id: string; name: string; icon: string; run: CursorCommand }[] = [
  { id: 'select-next', name: t('command.selectNext'), icon: 'text-cursor-input', run: selectNext },
  { id: 'select-all-occurrences', name: t('command.selectAll'), icon: 'list-checks', run: selectAll },
  { id: 'skip-occurrence', name: t('command.skip'), icon: 'skip-forward', run: skipOccurrence },
  { id: 'cursor-above', name: t('command.cursorAbove'), icon: 'arrow-up-from-line', run: (t, s, m) => addCursors(t, s, m, 'above') },
  { id: 'cursor-below', name: t('command.cursorBelow'), icon: 'arrow-down-from-line', run: (t, s, m) => addCursors(t, s, m, 'below') },
  { id: 'keep-main-cursor', name: t('command.keepMain'), icon: 'locate-fixed', run: (_t, s, m) => keepMain(s, m) },
];

/**
 * Obsidian's `setSelections` ignores its `main` argument (the first range is always the main
 * one), so the selection a command made "current" is remembered here per editor and matched
 * against the live selections on the next command. If the user changed them, it just won't match.
 */
const lastMain = new WeakMap<Editor, Sel>();

/** Selection-only commands: no text changes, so there is nothing to undo. */
function runCursorCommand(editor: Editor, run: CursorCommand, ignoreCase: boolean): void {
  const sels = selections(editor);
  const remembered = lastMain.get(editor);
  const known = remembered ? sels.findIndex((s) => s.anchor === remembered.anchor && s.head === remembered.head) : -1;
  const main = known >= 0 ? known : pickMain(sels, editor.posToOffset(editor.getCursor('head')));
  const result = run(editor.getValue(), sels, main, ignoreCase);
  if (!result) return;
  editor.setSelections(
    result.sels.map((s) => ({ anchor: editor.offsetToPos(s.anchor), head: editor.offsetToPos(s.head) })),
    result.main,
  );
  const m = result.sels[result.main];
  lastMain.set(editor, m);
  editor.scrollIntoView({ from: editor.offsetToPos(Math.min(m.anchor, m.head)), to: editor.offsetToPos(Math.max(m.anchor, m.head)) }, true);
}

class GoToLineModal extends Modal {
  constructor(app: App, private readonly editor: Editor) {
    super(app);
  }

  onOpen(): void {
    const { contentEl, editor } = this;
    const count = editor.lineCount();
    this.setTitle(t('goto.title'));
    let value = '';
    const go = () => {
      const target = parseLineTarget(value, count);
      if (!target) {
        new Notice(t('goto.invalid'));
        return;
      }
      const ch = Math.min(target.ch, editor.getLine(target.line).length);
      editor.setCursor({ line: target.line, ch });
      editor.scrollIntoView({ from: { line: target.line, ch }, to: { line: target.line, ch } }, true);
      this.close();
    };
    new Setting(contentEl).setName(t('goto.label', { count })).addText((t) => {
      t.setPlaceholder('42').onChange((v) => (value = v));
      t.inputEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          go();
        }
      });
      window.setTimeout(() => t.inputEl.focus(), 0);
    });
    new Setting(contentEl).addButton((b) => b.setButtonText(t('goto.button')).setCta().onClick(go));
  }

  onClose(): void {
    this.contentEl.empty();
  }
}

interface Settings {
  ignoreCase: boolean;
}

const DEFAULT_SETTINGS: Settings = { ignoreCase: false };

class SettingTab extends PluginSettingTab {
  constructor(app: App, private readonly plugin: LineEditingCommandsPlugin) {
    super(app, plugin);
  }

  display(): void {
    this.containerEl.empty();
    new Setting(this.containerEl)
      .setName(t('settings.ignoreCase.name'))
      .setDesc(t('settings.ignoreCase.desc'))
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.ignoreCase).onChange(async (value) => {
          this.plugin.settings.ignoreCase = value;
          await this.plugin.saveData(this.plugin.settings);
        }),
      );
    renderMore(this.containerEl, (el) => new Setting(el));
  }
}

export default class LineEditingCommandsPlugin extends Plugin {
  settings: Settings = { ...DEFAULT_SETTINGS };

  async onload() {
    this.settings = { ...DEFAULT_SETTINGS, ...((await this.loadData()) as Partial<Settings> | null) };
    this.addSettingTab(new SettingTab(this.app, this));
    for (const spec of SPECS) {
      this.addCommand({
        id: spec.id,
        name: spec.name,
        icon: spec.icon,
        editorCallback: (editor) => {
          const doc = new Doc(editor.getValue());
          const edit = spec.run(doc, selections(editor));
          if (edit.changes.length === 0 && edit.selections.length === 0) return;
          apply(editor, edit);
        },
      });
    }
    for (const spec of CURSOR_SPECS) {
      this.addCommand({
        id: spec.id,
        name: spec.name,
        icon: spec.icon,
        editorCallback: (editor) => runCursorCommand(editor, spec.run, this.settings.ignoreCase),
      });
    }
    this.addCommand({
      id: 'go-to-line',
      name: t('command.goToLine'),
      icon: 'arrow-down-to-line',
      editorCallback: (editor) => new GoToLineModal(this.app, editor).open(),
    });
  }
}
