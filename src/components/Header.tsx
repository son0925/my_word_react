export default function Header() {
  return (
    <div className="bg-gradient-to-b from-green-100 to-green-200 p-4 shadow-md">
      {/* 상단 로고 + 제목 + 마이페이지 */}
      <div className="flex flex-col sm:flex-row justify-between items-center min-h-20 h-full px-4">
        <div>
          <img src="/images/MyLogo.png" alt="Logo" className="w-20 h-auto rounded-full shadow-sm" />
        </div>
        <div className="sm:text-5xl text-xl font-extrabold text-green-800 mt-2 sm:mt-0">
          🌿 나만의 단어의 숲
        </div>
        <div className="sm:text-2xl text-sm font-semibold text-green-700 mt-2 sm:mt-0 cursor-pointer hover:text-green-900 transition-colors">
          마이페이지
        </div>
      </div>

      {/* 하단 메뉴 */}
      <div className="flex justify-around sm:flex-row flex-col items-center mt-3 gap-2">
        <div className="px-4 py-2 text-center sm:w-40 w-full bg-green-200 w-30 text-green-900 rounded-lg shadow hover:bg-green-300 transition-colors cursor-pointer">
          단어 추가
        </div>
        <div className="px-4 py-2 text-center sm:w-40 w-full bg-green-200 text-green-900 rounded-lg shadow hover:bg-green-300 transition-colors cursor-pointer">
          단어 리스트
        </div>
        <div className="px-4 py-2 text-center sm:w-40 w-full bg-green-200 text-green-900 rounded-lg shadow hover:bg-green-300 transition-colors cursor-pointer">
          단어 퀴즈
        </div>
        <div className="px-4 py-2 text-center sm:w-40 w-full bg-green-200 text-green-900 rounded-lg shadow hover:bg-green-300 transition-colors cursor-pointer">
          단어 공유
        </div>
      </div>
    </div>
  )
}
