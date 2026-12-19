import { Metadata } from "next";
import Image from "next/image"

export const metadata: Metadata = {
  title: 'About',
  description: 'AI와 빅데이터를 전공하는 우영찬의 관심사와 웹 프로젝트, 학습 기록을 소개합니다.'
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
          <p>
            AI와 빅데이터를 전공하고 있습니다. 일상에서 궁금했던 문제를 데이터로 살펴보고,
            분석한 결과를 웹 서비스로 만드는 데 관심이 있습니다.
          </p>
          <p>
            이곳에는 프로젝트에서 마주한 문제와 해결 과정, 새로 배운 기술과 러닝 이야기를 기록합니다.
          </p>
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
          <li>프론트엔드 개발 팁과 트릭</li>
          <li>새로운 기술 학습 기록</li>
          <li>프로젝트 경험담</li>
          <li>개발 도구 및 라이브러리 리뷰</li>
          <li>러닝과 일상에서 발견한 아이디어</li>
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
