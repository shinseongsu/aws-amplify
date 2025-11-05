export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <main className="text-center px-4">
        <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Next.js on AWS Amplify
        </h1>
        <p className="text-xl text-gray-700 dark:text-gray-300 mb-8">
          성공적으로 배포되었습니다!
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Next.js 문서
          </a>
          <a
            href="https://docs.amplify.aws"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Amplify 문서
          </a>
        </div>
        <div className="mt-12 text-sm text-gray-500 dark:text-gray-400">
          <p>환경: {process.env.NODE_ENV}</p>
        </div>
      </main>
    </div>
  );
}
