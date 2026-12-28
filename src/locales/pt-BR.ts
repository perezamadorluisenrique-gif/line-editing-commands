import type { Messages } from '../i18n.ts';

const ptBR: Messages = {
  'command.duplicateDown': 'Duplicar a linha ou seleção para baixo',
  'command.duplicateUp': 'Duplicar a linha ou seleção para cima',
  'command.blankBelow': 'Inserir linha em branco abaixo',
  'command.blankAbove': 'Inserir linha em branco acima',
  'command.selectLine': 'Selecionar linha (repita para estender)',
  'command.joinLines': 'Unir linhas',
  'command.sortAsc': 'Ordenar as linhas selecionadas (de A a Z)',
  'command.sortDesc': 'Ordenar as linhas selecionadas (de Z a A)',
  'command.reverseLines': 'Inverter as linhas selecionadas',
  'command.uniqueLines': 'Remover linhas duplicadas da seleção',
  'command.deleteToStart': 'Excluir até o início da linha',
  'command.deleteToEnd': 'Excluir até o fim da linha',
  'command.selectNext': 'Selecionar a palavra ou a próxima ocorrência',
  'command.selectAll': 'Selecionar todas as ocorrências',
  'command.skip': 'Ignorar esta ocorrência e selecionar a próxima',
  'command.cursorAbove': 'Adicionar cursor acima',
  'command.cursorBelow': 'Adicionar cursor abaixo',
  'command.keepMain': 'Manter apenas o cursor principal',
  'command.goToLine': 'Ir para o número da linha',

  'goto.title': 'Ir para a linha',
  'goto.label': 'Número da linha (de 1 a {count}) ou linha:coluna',
  'goto.invalid': 'Digite um número de linha, ou linha:coluna.',
  'goto.button': 'Ir',

  'settings.ignoreCase.name': 'Ignorar maiúsculas e minúsculas',
  'settings.ignoreCase.desc': 'Quando ativado, “Selecionar a palavra ou a próxima ocorrência”, “Selecionar todas as ocorrências” e “Ignorar esta ocorrência” também encontram texto com outras maiúsculas e minúsculas.',
};

export default ptBR;
