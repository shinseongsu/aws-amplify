# Next.js on AWS Amplify

AWS Amplify에 배포하기 위한 Next.js 프로젝트입니다.

## 배포 방법

### 1. GitHub 저장소 생성 및 푸시

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

### 2. AWS Amplify 콘솔에서 배포

1. [AWS Amplify 콘솔](https://console.aws.amazon.com/amplify/)에 접속
2. "New app" → "Host web app" 클릭
3. GitHub 연결 및 저장소 선택
4. 브랜치 선택 (main)
5. 빌드 설정 확인 (amplify.yml이 자동으로 감지됨)
6. "Save and deploy" 클릭

### 3. 배포 완료

몇 분 후 Amplify가 제공하는 URL에서 앱을 확인할 수 있습니다.

## 로컬 개발

```bash
# 의존성 설치
npm install

# 개발 서버 시작
npm run dev

# 빌드
npm run build

# 프로덕션 서버 시작
npm start
```

## 기술 스택

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- AWS Amplify

## 주요 설정

- `amplify.yml`: Amplify 빌드 설정
- `next.config.ts`: Next.js 설정 (standalone output mode)
- App Router 사용
