import type { Messages } from '../i18n.ts';

const fr: Messages = {
  'command.duplicateDown': 'Dupliquer la ligne ou la sélection vers le bas',
  'command.duplicateUp': 'Dupliquer la ligne ou la sélection vers le haut',
  'command.blankBelow': 'Insérer une ligne vide en dessous',
  'command.blankAbove': 'Insérer une ligne vide au-dessus',
  'command.selectLine': 'Sélectionner la ligne (répéter pour étendre)',
  'command.joinLines': 'Joindre les lignes',
  'command.sortAsc': 'Trier les lignes sélectionnées (de A à Z)',
  'command.sortDesc': 'Trier les lignes sélectionnées (de Z à A)',
  'command.reverseLines': 'Inverser les lignes sélectionnées',
  'command.uniqueLines': 'Supprimer les lignes en double dans la sélection',
  'command.deleteToStart': 'Supprimer jusqu’au début de la ligne',
  'command.deleteToEnd': 'Supprimer jusqu’à la fin de la ligne',
  'command.selectNext': 'Sélectionner le mot ou l’occurrence suivante',
  'command.selectAll': 'Sélectionner toutes les occurrences',
  'command.skip': 'Ignorer cette occurrence et sélectionner la suivante',
  'command.cursorAbove': 'Ajouter un curseur au-dessus',
  'command.cursorBelow': 'Ajouter un curseur en dessous',
  'command.keepMain': 'Ne garder que le curseur principal',
  'command.goToLine': 'Aller au numéro de ligne',

  'goto.title': 'Aller à la ligne',
  'goto.label': 'Numéro de ligne (de 1 à {count}) ou ligne:colonne',
  'goto.invalid': 'Saisissez un numéro de ligne, ou ligne:colonne.',
  'goto.button': 'Aller',

  'settings.ignoreCase.name': 'Ignorer la casse',
  'settings.ignoreCase.desc': 'Si cette option est activée, « Sélectionner le mot ou l’occurrence suivante », « Sélectionner toutes les occurrences » et « Ignorer cette occurrence » trouvent aussi le texte écrit avec d’autres majuscules.',
};

export default fr;
