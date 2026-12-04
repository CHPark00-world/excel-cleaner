# Excel Cleaner

엑셀 파일(.xlsx)을 올리면 중복 행을 제거하고, 숫자 열의 합계를 보여 주는 웹 앱입니다.

## 기술 스택

- Vite + React + TypeScript
- xlsx (브라우저에서 엑셀 파일 읽기/쓰기)
- Vitest (테스트)

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:5173 으로 접속합니다.

## 테스트

```bash
npm test
```

## 빌드

```bash
npm run build
```

## 사용법

1. 파일 선택 버튼으로 .xlsx 파일을 업로드합니다.
2. 중복 행이 제거된 테이블과 숫자 열의 합계가 표시됩니다.
3. "정리된 엑셀 다운로드" 버튼으로 결과를 내려받을 수 있습니다.
