const labels = [
  { text: 'Explorer', x: 22, y: 23, tilt: 7, orbit: 5.5, float: 4.2, delay: -1 },
  { text: 'Developer', x: 14, y: 44, tilt: -8, orbit: 6, float: 4.6, delay: -6 },
  { text: 'Problem Solver', x: 22, y: 65, tilt: 5, orbit: 7.5, float: 5, delay: -4 },
  { text: 'Creator', x: 78, y: 25, tilt: 12, orbit: 5, float: 4, delay: -7 },
  { text: 'Creative', x: 86, y: 47, tilt: -6, orbit: 6, float: 5.2, delay: -2 },
  { text: 'Observant', x: 78, y: 68, tilt: 8, orbit: 6.5, float: 4.8, delay: -5 },
];

function IdentityLabel({ label }) {
  const { text, x, y, tilt, orbit, float, delay } = label;
  return (
    <li
      className="identity-label"
      style={{
        '--x': `${x}%`, '--y': `${y}%`, '--tilt': `${tilt}deg`,
        '--orbit': `${orbit}s`, '--float': `${float}s`, '--delay': `${delay}s`,
      }}
    >
      {text}
      <span className='identity-star' aria-hidden='true'>✦</span>
    </li>
  );
}

export default function IdentityLabels() {
  return (
    <ul className='identity-labels' aria-label='About me'>
      {labels.map(label => <IdentityLabel key={label.text} label={label} />)}
    </ul>
  );
}
