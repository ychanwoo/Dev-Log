import ProjectIndex from "./ProjectIndex";

export const metadata = {
  title: "Projects",
  description: "우영찬의 프로젝트별 역할, 기술 선택, 문제 해결 과정과 공개 작업 기록입니다.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-gutter pb-section">
      <header className="py-section">
        <p className="eyebrow text-track">Youngchan Woo / Portfolio</p>
        <h1 className="display-font mt-4 text-6xl tracking-tight sm:text-8xl">Projects</h1>
        <p className="mt-5 max-w-xl leading-7 text-muted">
          러닝화 한 켤레의 주행거리부터 도시의 이동 경로까지, 데이터를 화면에 옮기며 해결한 문제를 정리했습니다.
        </p>
      </header>
      <ProjectIndex />
    </div>
  );
}
