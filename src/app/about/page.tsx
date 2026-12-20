import { Metadata } from "next";
import Image from "next/image"

export const metadata: Metadata = {
  title: 'About',
  description: '우영찬의 전공과 관심 분야, AI·데이터 분석과 웹 프로젝트에서 배운 내용을 소개합니다.'
}

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto p-8 text-ink space-y-12">

      {/* 헤더 섹션 */}
      <div className="text-center space-y-2">
        <h1 className="display-font text-5xl text-ink">About Me</h1>
        <p className="text-lg text-muted">러닝을 즐기고, 데이터를 탐구하며, 웹 서비스를 만듭니다.</p>
      </div>

      {/* 프로필 이미지 & 기본 정보 */}
      <div className="flex flex-col items-center space-y-2">
        <div className="w-32 h-32 border-4 border-lane rounded-full shadow-lg">
          <Image src="/profile.png" alt="우영찬 프로필 일러스트" width={110} height={110} className="ml-1"/>
        </div>
        <h2 className="text-2xl font-semibold mt-4">우영찬</h2>
        <p className="text-muted">AI &amp; Big Data</p>
      </div>

      {/* 소개 */}
      <section className="space-y-4">
        <h3 className="text-2xl font-bold">👋 소개</h3>
        <div className="space-y-2 text-ink leading-relaxed">
          <p>데이터를 분석해 문제를 이해하고, 그 결과를 웹 서비스로 구현하는 데 관심이 있습니다.</p>
          <p>이곳에는 AI와 빅데이터를 전공하며 공부한 내용과 프로젝트에서 문제를 해결하며 배운 점을 기록합니다.</p>
        </div>
      </section>

      {/* 기술 스택 */}
      <section className="space-y-4">
        <h3 className="text-2xl font-bold">🛠️ 기술 스택</h3>
        <h4 className="font-bold">Frontend</h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {[
            'JavaScript', 'TypeScript', 'React',
            'Next.js', 'HTML/CSS', 'Tailwind CSS',
            'Git', 'Node.js', 'Figma'
          ].map((tech) => (
            <div key={tech} className="px-4 py-2 border rounded-lg shadow-sm text-center text-ink hover:bg-mist transition">
              <span>{tech}</span>
            </div>
          ))}
        </div>
        <h4 className="font-bold">Data Science</h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {[
            'Python', 'Numpy', 'Pandas','R'
          ].map((tech) => (
            <div key={tech} className="px-4 py-2 border rounded-lg shadow-sm text-center text-ink hover:bg-mist transition">
              <span>{tech}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 블로그 목적 */}
      <section className="space-y-4">
        <h3 className="text-2xl font-bold">📝 블로그 목적</h3>
        <ul className="list-disc list-inside space-y-1 text-ink">
          <li>AI와 빅데이터 전공에서 익힌 개념과 데이터 분석 방법</li>
          <li>TypeScript와 React, Next.js를 공부하며 정리한 원리와 예제</li>
          <li>프로젝트에서 마주한 오류의 원인과 해결 과정에서 배운 점</li>
        </ul>
      </section>

      {/* 관심사 */}
      <section className="space-y-4">
        <h3 className="text-2xl font-bold">🎯 취미</h3>
        <ul className="list-disc list-inside space-y-1 text-ink">
          <li>매일 5키로 러닝</li>
          <li>해외축구 시청</li>
          <li>자기개발 관련 독서</li>
        </ul>
      </section>

    </div>
  );
}
