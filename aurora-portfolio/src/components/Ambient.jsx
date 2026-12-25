const motes = [
  { left: '8%', top: '22%', size: 3, delay: 0, time: 26, rise: 120 },
  { left: '18%', top: '68%', size: 2, delay: -6, time: 32, rise: 160 },
  { left: '29%', top: '12%', size: 4, delay: -12, time: 24, rise: 100 },
  { left: '41%', top: '82%', size: 2, delay: -3, time: 30, rise: 150 },
  { left: '53%', top: '38%', size: 3, delay: -16, time: 28, rise: 130 },
  { left: '62%', top: '74%', size: 2, delay: -9, time: 34, rise: 170 },
  { left: '71%', top: '18%', size: 5, delay: -20, time: 22, rise: 110 },
  { left: '79%', top: '56%', size: 2, delay: -5, time: 29, rise: 140 },
  { left: '88%', top: '28%', size: 3, delay: -14, time: 27, rise: 120 },
  { left: '94%', top: '80%', size: 2, delay: -1, time: 31, rise: 160 },
  { left: '35%', top: '52%', size: 2, delay: -18, time: 35, rise: 180 },
  { left: '66%', top: '92%', size: 3, delay: -11, time: 25, rise: 100 }
]

/**
 * Slow atmosphere for the whole page: three violet light pools and a few
 * drifting motes. Pure CSS, no scroll work, no pointer work, behind the text.
 */
export default function Ambient() {
  return (
    <div className="ambient" aria-hidden="true">
      <span className="ambient-pool pool-a" />
      <span className="ambient-pool pool-b" />
      <span className="ambient-pool pool-c" />
      {motes.map((mote, index) => (
        <span
          className="mote"
          key={index}
          style={{
            left: mote.left,
            top: mote.top,
            '--size': `${mote.size}px`,
            '--delay': `${mote.delay}s`,
            '--time': `${mote.time}s`,
            '--rise': `${mote.rise}px`
          }}
        />
      ))}
    </div>
  )
}
