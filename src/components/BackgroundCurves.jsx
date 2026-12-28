const CURVE_TRACKS = [
  // Top edge band: right below the navbar
  {
    d: 'M1560 45 C 1180 10, 920 130, 520 55 C 220 5, 40 95, -140 35',
    direction: 'rtl',
    width: 2.25,
  },
  {
    d: 'M1580 80 C 1200 45, 940 165, 540 90 C 240 40, 60 130, -120 70',
    direction: 'ltr',
    width: 1.5,
  },
  // Band 1: Top Hero area
  {
    d: 'M-120 140 C 240 50, 460 280, 860 185 C 1180 105, 1340 235, 1560 155',
    direction: 'ltr',
    width: 2.25,
  },
  {
    d: 'M-140 190 C 230 100, 480 330, 890 235 C 1210 155, 1360 285, 1580 205',
    direction: 'rtl',
    width: 1.5,
  },
  // Band 1b: Mid-Hero sweep
  {
    d: 'M-140 275 C 220 215, 500 375, 880 290 C 1180 225, 1360 325, 1580 265',
    direction: 'ltr',
    width: 2,
  },
  // Band 2: Hero -> About transition
  {
    d: 'M1560 390 C 1220 310, 960 510, 560 415 C 240 340, 60 460, -140 385',
    direction: 'rtl',
    width: 2.25,
  },
  {
    d: 'M1580 440 C 1240 360, 980 560, 580 465 C 260 390, 80 510, -120 435',
    direction: 'ltr',
    width: 1.5,
  },
  // Band 3: About section
  {
    d: 'M-140 720 C 220 620, 500 880, 880 765 C 1180 675, 1360 815, 1580 735',
    direction: 'ltr',
    width: 2.25,
  },
  {
    d: 'M-120 775 C 240 675, 520 935, 900 820 C 1200 730, 1380 870, 1600 790',
    direction: 'rtl',
    width: 1.5,
  },
  // Band 4: About -> Services transition
  {
    d: 'M1560 1050 C 1180 950, 940 1210, 540 1105 C 220 1020, 40 1170, -140 1090',
    direction: 'rtl',
    width: 2.25,
  },
  {
    d: 'M1580 1105 C 1200 1005, 960 1265, 560 1160 C 240 1075, 60 1225, -120 1145',
    direction: 'ltr',
    width: 1.5,
  },
  // Band 5: Services -> Map & Form
  {
    d: 'M-140 1420 C 240 1310, 540 1580, 900 1460 C 1200 1360, 1380 1510, 1580 1430',
    direction: 'ltr',
    width: 2.25,
  },
  {
    d: 'M-120 1475 C 260 1365, 560 1635, 920 1515 C 1220 1415, 1400 1565, 1600 1485',
    direction: 'rtl',
    width: 1.5,
  },
  // Band 6: Map & Form -> FAQ
  {
    d: 'M1560 1820 C 1180 1720, 920 1980, 540 1870 C 220 1780, 40 1940, -140 1860',
    direction: 'rtl',
    width: 2.25,
  },
  {
    d: 'M1580 1875 C 1200 1775, 940 2035, 560 1925 C 240 1835, 60 1995, -120 1915',
    direction: 'ltr',
    width: 1.5,
  },
  // Band 7: FAQ section
  {
    d: 'M-120 2220 C 260 2120, 540 2370, 920 2260 C 1220 2170, 1380 2310, 1580 2230',
    direction: 'ltr',
    width: 2.25,
  },
  {
    d: 'M-140 2275 C 240 2175, 520 2425, 900 2315 C 1200 2225, 1360 2365, 1560 2285',
    direction: 'rtl',
    width: 1.5,
  },
  // Band 8: Bottom / Footer area
  {
    d: 'M1560 2580 C 1180 2490, 900 2720, 520 2615 C 200 2530, 40 2660, -140 2590',
    direction: 'rtl',
    width: 2.25,
  },
  {
    d: 'M1580 2635 C 1200 2545, 920 2775, 540 2670 C 220 2585, 60 2715, -120 2645',
    direction: 'ltr',
    width: 1.5,
  },
];

export default function BackgroundCurves() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      <svg
        className="w-full h-full"
        viewBox="0 0 1440 2800"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {CURVE_TRACKS.map((track, idx) => (
          <g key={idx}>
            {/* Subtle static track */}
            <path
              d={track.d}
              stroke="#169A62"
              strokeOpacity="0.14"
              strokeWidth={track.width}
            />
            {/* Single traveling spot along the exact track */}
            <path
              d={track.d}
              pathLength="100"
              stroke="#128252"
              strokeOpacity="0.45"
              strokeWidth={track.width + 0.75}
              strokeLinecap="round"
              style={{ animationDelay: `${(idx * -1.7).toFixed(1)}s` }}
              className={track.direction === 'ltr' ? 'curve-flow-ltr' : 'curve-flow-rtl'}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
