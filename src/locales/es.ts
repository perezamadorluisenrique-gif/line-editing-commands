import type { Messages } from '../i18n.ts';

const es: Messages = {
  'command.duplicateDown': 'Duplicar la línea o selección hacia abajo',
  'command.duplicateUp': 'Duplicar la línea o selección hacia arriba',
  'command.blankBelow': 'Insertar una línea en blanco debajo',
  'command.blankAbove': 'Insertar una línea en blanco encima',
  'command.selectLine': 'Seleccionar línea (repite para ampliar)',
  'command.joinLines': 'Unir líneas',
  'command.sortAsc': 'Ordenar las líneas seleccionadas (de la A a la Z)',
  'command.sortDesc': 'Ordenar las líneas seleccionadas (de la Z a la A)',
  'command.reverseLines': 'Invertir el orden de las líneas seleccionadas',
  'command.uniqueLines': 'Quitar las líneas duplicadas de la selección',
  'command.deleteToStart': 'Borrar hasta el inicio de la línea',
  'command.deleteToEnd': 'Borrar hasta el final de la línea',
  'command.selectNext': 'Seleccionar la palabra o la siguiente coincidencia',
  'command.selectAll': 'Seleccionar todas las coincidencias',
  'command.skip': 'Saltar esta coincidencia y seleccionar la siguiente',
  'command.cursorAbove': 'Añadir cursor encima',
  'command.cursorBelow': 'Añadir cursor debajo',
  'command.keepMain': 'Conservar solo el cursor principal',
  'command.goToLine': 'Ir al número de línea',

  'goto.title': 'Ir a la línea',
  'goto.label': 'Número de línea (de 1 a {count}) o línea:columna',
  'goto.invalid': 'Escribe un número de línea, o línea:columna.',
  'goto.button': 'Ir',

  'settings.ignoreCase.name': 'Ignorar mayúsculas y minúsculas',
  'settings.ignoreCase.desc': 'Si está activado, «Seleccionar la palabra o la siguiente coincidencia», «Seleccionar todas las coincidencias» y «Saltar esta coincidencia» también encuentran texto escrito con otras mayúsculas.',
};

export default es;
