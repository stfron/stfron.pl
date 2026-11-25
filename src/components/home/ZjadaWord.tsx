/**
 * The word "zjada" with a bite taken out of it (one shared bite from below plus
 * crumbs), ported 1:1 from design-reference/zjada.svg. Pass a unique `maskId`
 * when it is used more than once on a page.
 */
const BITE: readonly (readonly [number, number, number])[] = [
  [150, 126, 17],
  [174, 120, 25],
  [198, 122, 23],
  [226, 124, 34],
  [258, 126, 31],
  [286, 128, 22],
  [306, 131, 15],
];

const CRUMBS: readonly string[] = [
  '164.6,138.5 164.0,140.9 162.9,142.2 160.6,141.5 159.4,138.8 161.0,137.7',
  '170.2,134.6 175.6,133.4 177.3,137.1 173.7,140.0 168.4,140.1',
  '165.8,154.8 167.4,153.1 169.2,154.2 167.6,156.3',
  '187.0,162.0 186.0,163.2 184.7,161.8 185.8,160.9',
  '198.8,137.4 197.7,139.7 195.8,139.2 195.1,136.6 197.1,136.4',
  '202.0,133.1 210.5,131.2 211.2,137.9 203.1,138.6',
  '216.1,139.0 218.6,139.3 220.5,142.0 216.8,144.1 213.7,141.2',
  '228.1,145.0 220.8,141.6 222.4,135.8 228.4,133.6 232.4,139.0',
  '214.2,149.2 216.9,153.0 213.0,156.2 209.2,153.8 209.9,150.3',
  '225.3,156.9 225.4,159.1 223.8,160.0 221.2,158.1 222.8,156.0',
  '204.4,167.1 203.2,166.7 203.0,165.2 203.9,164.8 205.4,165.2 204.9,166.8',
  '232.7,171.3 231.1,171.0 231.1,169.1 233.2,168.7 233.8,170.1',
  '243.7,142.7 242.3,139.9 244.0,136.4 247.4,136.9 250.9,138.9 247.0,142.5',
  '269.4,146.1 266.3,147.3 263.7,144.5 266.2,140.6 269.2,142.6',
  '254.3,157.8 252.8,156.3 254.5,154.6 255.6,155.4',
  '276.4,139.6 277.9,137.9 279.4,138.5 279.8,140.0 277.4,140.7',
  '272.7,156.9 274.4,159.1 272.1,160.6 270.3,158.2',
  '264.0,171.4 263.2,172.7 261.7,172.7 262.6,171.2',
];

export function ZjadaWord({
  maskId = 'zjada-bite',
  label = 'zjada',
}: {
  maskId?: string;
  label?: string;
}) {
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="-20 0 400 140"
      style={{
        display: 'inline',
        height: '1.12em',
        width: 'auto',
        verticalAlign: '-0.24em',
        overflow: 'visible',
      }}
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="-20" y="0" width="400" height="140">
          <rect x="-20" width="400" height="140" fill="#FFFFFF" />
          {BITE.map(([cx, cy, r]) => (
            <circle key={cx} cx={cx} cy={cy} r={r} fill="#000000" />
          ))}
        </mask>
      </defs>
      <text
        x="8"
        y="112"
        textLength="330"
        lengthAdjust="spacingAndGlyphs"
        fontWeight="700"
        fontSize="128"
        fill="currentColor"
        mask={`url(#${maskId})`}
        style={{ fontFamily: 'var(--font-display)' }}
      >
        zjada
      </text>
      <g
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinejoin="round"
        transform="translate(0 -22)"
      >
        {CRUMBS.map((points) => (
          <polygon key={points} points={points} />
        ))}
      </g>
    </svg>
  );
}
