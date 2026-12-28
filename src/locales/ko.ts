import type { Messages } from '../i18n.ts';

const ko: Messages = {
  'command.duplicateDown': '줄 또는 선택 영역을 아래로 복제',
  'command.duplicateUp': '줄 또는 선택 영역을 위로 복제',
  'command.blankBelow': '아래에 빈 줄 삽입',
  'command.blankAbove': '위에 빈 줄 삽입',
  'command.selectLine': '줄 선택(반복하면 확장)',
  'command.joinLines': '줄 합치기',
  'command.sortAsc': '선택한 줄 정렬(A에서 Z)',
  'command.sortDesc': '선택한 줄 정렬(Z에서 A)',
  'command.reverseLines': '선택한 줄 순서 뒤집기',
  'command.uniqueLines': '선택 영역에서 중복 줄 제거',
  'command.deleteToStart': '줄 처음까지 삭제',
  'command.deleteToEnd': '줄 끝까지 삭제',
  'command.selectNext': '단어 또는 다음 항목 선택',
  'command.selectAll': '모든 항목 선택',
  'command.skip': '이 항목을 건너뛰고 다음 항목 선택',
  'command.cursorAbove': '위에 커서 추가',
  'command.cursorBelow': '아래에 커서 추가',
  'command.keepMain': '기본 커서만 남기기',
  'command.goToLine': '줄 번호로 이동',

  'goto.title': '줄로 이동',
  'goto.label': '줄 번호(1~{count}) 또는 줄:열',
  'goto.invalid': '줄 번호 또는 줄:열을 입력하세요.',
  'goto.button': '이동',

  'settings.ignoreCase.name': '대소문자 구분 안 함',
  'settings.ignoreCase.desc': '켜면 "단어 또는 다음 항목 선택", "모든 항목 선택", "이 항목 건너뛰기"가 대소문자가 다른 텍스트도 찾습니다.',
};

export default ko;
