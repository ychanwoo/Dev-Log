"use client";

import { Handle, HandleRoot, Item, Provider, Root } from "react-compare-slider/components";
import { useReactCompareSlider } from "react-compare-slider/hooks";

// Both layers use the same sample points. The map shows a small area of the dataset.
const groups = [
  [60, 90, 4], [116, 205, 6], [211, 74, 5], [276, 188, 7],
  [449, 91, 6], [524, 197, 4], [637, 80, 7], [664, 186, 1],
];
const offsets = [[0, 0], [-22, 10], [24, 8], [-5, 24], [5, -23], [-26, -17], [23, -15]];

function MapLayer({ clustered = false }: { clustered?: boolean }) {
  const grid = clustered ? "cluster-grid" : "pin-grid";
  return (
    <svg aria-hidden="true" className="h-full w-full" viewBox="0 0 720 250" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id={grid} width="110" height="68" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
          <rect width="110" height="68" fill="#faf8ef" />
          <path fill="#e5e2d6" d="M2 2h62v27H2zM68 2h38v27H68zM2 33h28v31H2zM34 33h72v31H34z"/>
        </pattern>
      </defs>
      <rect width="720" height="250" fill={`url(#${grid})`} />
      <path fill="#bfd4ad" d="M0 127l76-25 17 53L0 186zM512 0h104l-62 24-28 6zM360 250l-24-77 78-25 31 102z"/>
      <path d="M-10 244Q140 228 164 135T339 82T526 120T740 -4" stroke="#abd4dd" strokeWidth="38" fill="none"/>
      <path d="M-10 210L730 -30M28 -10L126 260M450 -10L545 260M100 260L730 55" stroke="#fffdf6" strokeWidth="9" fill="none"/>
      {groups.map(([x, y, count]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          {clustered && count >= 4 ? (
            <>
              <circle r="23" fill="#184d46" opacity=".2" />
              <circle r="17" fill="#184d46" stroke="#fffdf6" strokeWidth="2" />
              <text textAnchor="middle" y="5" fill="white" fontSize="15" fontWeight="700">{count}</text>
            </>
          ) : offsets.slice(0, count).map(([dx, dy]) => (
            <g key={dx} transform={`translate(${dx} ${dy})`}>
              <path d="M0 0Q-10-12-10-18a10 10 0 1 1 20 0Q10-12 0 0Z" fill="#ac381a" stroke="#fffdf6" strokeWidth="1.5" />
              <circle cy="-18" r="3.5" fill="#fffdf6" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

export default function MarkerComparison() {
  const slider = useReactCompareSlider({ keyboardIncrement: "5%" });
  return (
    <figure className="mt-8">
      <div className="mb-2 flex justify-between text-sm font-semibold">
        <span>개별 핀</span><span>가까운 핀 묶기</span>
      </div>
      <Provider {...slider}>
        <Root className="h-48 rounded-sm sm:h-auto sm:aspect-[72/25]">
          <Item item="itemOne"><MapLayer /></Item>
          <Item item="itemTwo"><MapLayer clustered /></Item>
          <HandleRoot aria-label="개별 핀과 묶은 핀 비교" className="focus-visible:outline-offset-[-4px]">
            <Handle buttonStyle={{ background: "#192927", width: 44, height: 44 }} />
          </HandleRoot>
        </Root>
      </Provider>
      <figcaption className="mt-3 flex flex-wrap justify-between gap-1 text-sm text-muted">
        <span>상권 일부를 가정한 예시 지도입니다.</span>
        <span>손잡이를 끌거나 좌우 방향키로 비교하세요.</span>
      </figcaption>
    </figure>
  );
}
