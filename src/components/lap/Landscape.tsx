// Keep the horizon continuous at the seam, including the return to the start.
const terrain = [
  "L64 42 90 45 135 31 184 48 246 51 334 76 420 70 502 53 550 58 651 32 734 51 809 39 862 43 915 26 948 34 970 32 1080 64 1150 51",
  "L95 50 240 71 293 62 379 68 438 50 510 45 546 32 578 36 617 21 721 54 862 72 951 61 1008 67 1138 52",
  "L70 55 134 69 300 78 544 61 608 67 727 58 766 43 863 51 978 67 1120 49",
  "L80 44 145 51 212 42 298 62 355 54 498 73 550 62 672 69 742 53 834 62 955 51 1052 67 1130 47",
];

function Palm() {
  return <g fill="currentColor">
    <path d="M-3 0Q4 -39 -4 -82H-2Q6 -37 3 0Z" />
    <g transform="translate(-3 -80)">
      {[-58,-20,15,49,85,122,167,206].map(angle => (
        <path key={angle} transform={`rotate(${angle})`} d="M0 0Q10 -16 25 -6L18 -7 19 -5 13 -6 15 -4 9 -4 10 -2Z"/>
      ))}
    </g>
  </g>;
}

function Landmark({ scene }: { scene: number }) {
  return <svg className="landmark" viewBox="0 0 240 110" fill="currentColor">
    {scene === 0 && <>
      <g transform="translate(105 111) rotate(-6)"><Palm /></g>
      <g transform="translate(146 111) scale(.68) rotate(8)"><Palm /></g>
      <path d="M0 110Q85 89 129 99T240 110Z"/>
    </>}
    {scene === 1 && <>
      <path d="M20 110V64L59 52V40L102 33V22H121V33L166 40V52L210 64V110Z"/>
      {[54,70,86].map(y=><path key={y} d={`M69 ${y}h90`} stroke="var(--hill)" strokeDasharray="6 4" strokeWidth="7"/>)}
    </>}
    {scene === 2 && <>
      <path d="M6 110V82L60 62V32H81V72H98V48H121V16H159V56H175V43H206V81H228V110Z"/>
      {[31,46,61,76].map(y=><path key={y} d={`M128 ${y}h26`} stroke="var(--hill)" strokeDasharray="3 5" strokeWidth="5"/>)}
    </>}
    {scene === 3 && <path d="M0 110L0 94H240V110ZM68 90L128 12V90ZM134 24L171 90H134ZM64 96H187L174 106H72Z"/>}
  </svg>;
}

export default function Landscape() {
  return <>
    <div className="lap-sun" />
    <div className="lap-ridge">
      {[0,1,2].map(i => <svg key={i} viewBox="0 0 1200 100" preserveAspectRatio="none">
        <path d="M0 50L110 20 164 32 221 28 346 62 450 48 526 53 680 19 714 22 760 14 880 43 1008 29 1089 47 1140 41 1200 50V100H0Z"/>
      </svg>)}
    </div>
    <div className="lap-scenes">
      {[0,1,2,3,0].map((scene,i) => <div className="lap-scene" key={i}>
        <svg className="lap-hills" viewBox="0 0 1200 100" preserveAspectRatio="none">
          <path fill="var(--hill)" d={`M0 60${terrain[scene]}L1200 60V100H0Z`}/>
          <path fill="var(--foothill)" d="M0 73Q66 55 149 71T336 81T550 76T697 70T894 76Q975 49 1044 61T1200 73V100H0Z"/>
          <path fill="currentColor" d="M0 88Q90 75 230 92T470 91T668 91T902 84T1200 88V100H0Z"/>
        </svg>
        <Landmark scene={scene}/>
        <svg className="lap-birds" viewBox="0 0 100 34" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M5 12q8 0 12 5 2 -6 10 -8M37 25q6 0 9 4 4 -6 9 -6M61 6q10 0 15 5 5 -7 14 -8"/>
        </svg>
      </div>)}
    </div>
  </>;
}
