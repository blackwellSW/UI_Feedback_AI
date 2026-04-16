# AI 기반 UI 피드백 생성기

웹사이트 스크린샷을 업로드하면 Gemini AI가 UI/UX 관점에서 잘한 점 3가지와 개선할 점 3가지를 분석해주는 단일 페이지 웹 도구입니다.

## 사용 방법

1. `script.js` 상단의 `API_KEY` 변수에 Google AI API 키를 입력합니다.
2. `index.html`을 브라우저에서 열고 스크린샷 이미지(PNG/JPEG)를 업로드합니다.
3. **분석 시작!** 버튼을 클릭하면 Gemini가 분석 결과를 출력합니다.

## 구조

```text
.
├── index.html   # UI
├── style.css    # 스타일
└── script.js    # 파일 업로드, Gemini API 호출 로직
```

## 환경 설정

```js
// script.js
const API_KEY = "YOUR_GOOGLE_AI_API_KEY";
```

Google AI Studio([aistudio.google.com](https://aistudio.google.com))에서 API 키를 발급받을 수 있습니다.

## 사용 모델

- `gemini-2.5-flash` (Google Generative Language API)
