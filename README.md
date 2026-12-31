# 15분 칼리스테닉스 한 달 챌린지 (Mobile PWA)

하루 15분 맨몸운동 한 달(30일) 프로그램과 실시간 관절 애니메이션 자세 가이드, 월별 챌린지 추적기를 담은 모바일 설치형 앱(PWA)입니다.

## 주요 기능
- **한 달(30일) 체계적 커리큘럼**: 1주차(기초 적응 35/25초) → 2주차(지구력 40/20초) → 3주차(체형 조각 45/15초) → 4주차(피크 마스터 50/10초), 7일마다 15분 액티브 리커버리 포함 (모든 날짜 정확히 15분 00초)
- **실시간 관절 애니메이션 가이드**: 31개 전 동작에 부드러운 키프레임 관절 애니메이션, 타겟 근육 하이라이트, 호흡·움직임 단계 동기화, `0.5x` 슬로우모션 지원
- **매일·매달 추적기**: 동작별 체크리스트, 30일 캘린더, 월별 전환(`YYYY-MM`) 및 히스토리 비교, JSON 백업/복원
- **모바일 앱 최적화**: 오프라인 실행(Service Worker), 운동 중 화면 꺼짐 방지(Wake Lock API), iOS/Android 홈 화면 설치

## 스마트폰에 설치해 매달 사용하기

### 1) 가장 쉬운 방법: 무료 정적 호스팅 배포 (HTTPS)
PWA는 HTTPS 주소에서 스마트폰 홈 화면에 네이티브 앱처럼 설치됩니다. 이 폴더 전체를 아래 중 아무 곳에나 올리면 1분 만에 완료됩니다.
- **GitHub Pages** / **Cloudflare Pages** / **Vercel** / **Netlify** (빌드 과정 없이 정적 폴더 그대로 배포)

배포된 URL을 스마트폰으로 연 뒤:
- **iPhone (Safari)**: 하단 공유 버튼(`□↑`) → **홈 화면에 추가**
- **Android (Chrome)**: 우측 상단 메뉴(`⋮`) → **앱 설치** (또는 앱 내 `기록·설치` 탭의 설치 버튼 클릭)

### 2) 로컬 PC에서 바로 테스트하기
```bash
npx serve .
# 또는
python3 -m http.server 8080
```
브라우저에서 `http://localhost:8080` 접속

### 3) 추후 App Store / Google Play 네이티브 패키징이 필요할 때
별도 코드 재작성 없이 **Capacitor**로 감싸 바로 iOS(`.ipa`) / Android(`.apk`/`.aab`) 앱으로 빌드할 수 있습니다.
```bash
npm init -y
npm install @capacitor/core @capacitor/cli @capacitor/ios @capacitor/android
npx cap init "15분 칼리스테닉스" com.calisthenics.daily15 --web-dir .
npx cap add ios
npx cap add android
```
