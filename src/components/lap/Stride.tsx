function Leg({ far = false }) {
  return <g transform="translate(48 53)">
    <g className={far ? "thigh far" : "thigh"}>
      <g transform="translate(0 21)">
        <g className="shin">
          <path d="M-3 -2Q-5 6 -2 13L-1 21H2L3 0Z"/>
          <path d="M-2 15H2.5V21H-2Z" fill="#fff5d8"/>
          <path d="M-2 20L2 19Q5 22 10 22L11 25H-3Z" fill="#ff5c27" stroke="#3f261d" strokeWidth=".8"/>
          <path d="M-3 25H11" stroke="#fff5d8" strokeWidth="1.5"/>
        </g>
      </g>
      <path d="M-5 6L-3 22Q0 26 3 21L6 7Z"/>
      <path d="M-6 -4H6L8 13L-6 15Q-9 6 -6 -4Z" fill="#172f2e"/>
      <path d="M-5 3L-4 14" stroke="#ffb243" strokeWidth="1.6"/>
    </g>
  </g>;
}

function Arm({ far = false }) {
  return <g transform="translate(55 31)">
    <g className={far ? "arm far" : "arm"}>
      <path d="M0 0L-1 15L13 11" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M11 10L14 7L18 8L17 12L12 13Z"/>
    </g>
  </g>;
}

export default function Stride() {
  return <svg className="stride" viewBox="0 0 100 104" fill="currentColor">
    <ellipse cx="48" cy="99" rx="23" ry="2.2" fill="#511d14" opacity=".42"/>
    <g className="bounce">
      <Arm far />
      <Leg far />
      <path d="M53 20L59 20L57 32H50Z"/>
      <path d="M53 13Q61 8 65 15L67 20H65L64 24H57L53 20Z"/>
      <path d="M52 21Q44 14 52 10Q55 5 63 9L69 9Q68 16 60 14L58 18L55 17L55 21Z" fill="#112624"/>
      <path d="M42 51L46 38Q47 24 55 25L61 29Q64 34 57 41L54 52Z" fill="#fff7da" stroke="#243933" strokeWidth="1"/>
      <path d="M44 43L59 36L57 42L43 48Z" fill="#e7481f"/>
      <Leg />
      <Arm />
    </g>
  </svg>;
}
