// HTML 요소
const imageUploader = document.getElementById('imageUploader');
const imagePreview = document.getElementById('imagePreview');
const analyzeButton = document.getElementById('analyzeButton');
const resultText = document.getElementById('resultText');
const loader = document.getElementById('loader');

// API 키 설정
const API_KEY = "YOUR_API_KEY_HERE";

// API 요청에 보낼 이미지 데이터와 타입을 저장할 변수들
let base64Image = null;
let mimeType = "";

// 파일 업로드 
imageUploader.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // 파일 타입 저장
    mimeType = file.type;

    // FileReader 객체를 사용해 이미지 파일을 읽음
    const reader = new FileReader();
    // 파일 읽기가 완료되면 실행되는 함수
    reader.onload = (e) => {
      // 이미지 미리보기 표시
      imagePreview.src = e.target.result;
      imagePreview.style.display = 'block'; 
        
      // Base64 데이터 저장
      base64Image = e.target.result.split(',')[1];
    };
    reader.readAsDataURL(file);
});


// '분석 시작' 버튼 클릭 시
analyzeButton.addEventListener('click', async () => {
    // API 키 유효성 검사
    if (API_KEY === "YOUR_API_KEY_HERE" || API_KEY.length < 30) {
        alert("script.js 파일 상단의 API_KEY 변수에 실제 Google AI API 키를 입력해야 합니다!");
        return;
    }
    // 이미지 업로드 유효성 검사
    if (!base64Image) {
        alert("먼저 이미지 파일을 업로드하세요!");
        return;
    }

    // 로딩 UI
    loader.style.display = 'block';
    resultText.innerHTML = "<p>AI가 분석 중입니다... 잠시만 기다려주세요.</p>";

    // Gemini API 호출
    try {
        // Gemini에 보낼 프롬프트
        const prompt = "너는 전문 UI/UX 디자이너야. 이 웹페이지 스크린샷을 보고, 사용성(Usability) 관점에서 3가지 잘한 점과 3가지 개선할 점을 '목록'으로 설명해 줘.";

        const requestBody = {
            contents: [{
                parts: [
                    { text: prompt },
                    {
                        inlineData: {
                            mimeType: mimeType,
                            data: base64Image
                        }
                    }
                ]
            }]
        };
        
        // fetch 함수를 사용해 Google API 서버에 POST 요청
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestBody)
        });

        // 서버 응답을 JSON 객체로 변환
        const data = await response.json();

        if (!response.ok) {
            // 응답이 OK가 아닐 때, Google이 보낸 에러 메시지 표시
            const errorMessage = data?.error?.message || `HTTP error! status: ${response.status}`;
            throw new Error(errorMessage);
        }
        
        // 결과 표시
        const feedback = data.candidates[0].content.parts[0].text;
        resultText.innerText = feedback;

    } catch (error) {
        // 예외 처리
        console.error("API 호출 오류:", error);
        resultText.innerText = `오류가 발생했습니다: ${error.message}\n(API 엔드포인트 또는 모델 이름 문제일 수 있습니다.)`;
    } finally {
        // 로딩 UI 종료
        loader.style.display = 'none';
    }
});