// Size and thickness of the letter, in vw
const SIZE = 45
const DEPTH = 3

const FACE_COLOR = 'rgb(255, 118, 13)'
const SIDE_COLOR = 'rgb(130, 55, 0)'

// Outline of the W on a 1000x1000 grid (y points down)
const OUTLINE = [
  [241, 888], [205, 174], [348, 174], [367, 524], [368, 747],
  [426, 336], [574, 336], [627, 748], [627, 513], [645, 174],
  [795, 174], [755, 888], [542, 888], [499, 517], [460, 888],
]

const FACE_SHAPE = `polygon(${OUTLINE.map(([x, y]) => `${x / 10}% ${y / 10}%`).join(', ')})`

// One wall per outline edge, standing between the front and back face
const WALLS = OUTLINE.map(([x1, y1], i) => {
  const [x2, y2] = OUTLINE[(i + 1) % OUTLINE.length]
  const scale = SIZE / 1000
  const angle = Math.atan2(y2 - y1, x2 - x1)
  return {
    width: `${Math.hypot(x2 - x1, y2 - y1) * scale}vw`,
    transform: `translate3d(${x1 * scale}vw, ${y1 * scale}vw, ${-DEPTH / 2}vw) rotateZ(${angle}rad) rotateX(90deg)`,
  }
})

export function BigW() {
  return (
    // Opacity sits on the container so overlapping surfaces don't add up
    <div aria-hidden="true" className="fixed inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden" style={{ perspective: '1000px', opacity: 0.1 }}>
      <div
        className="animate-spin-y relative shrink-0"
        style={{
          transformStyle: 'preserve-3d',
          width: `${SIZE}vw`,
          height: `${SIZE}vw`,
        }}
      >
        {[-DEPTH / 2, DEPTH / 2].map((z) => (
          <div key={z} className="absolute inset-0" style={{ background: FACE_COLOR, clipPath: FACE_SHAPE, transform: `translateZ(${z}vw)` }} />
        ))}
        {WALLS.map((wall, i) => (
          <div key={i} className="absolute top-0 left-0" style={{ ...wall, height: `${DEPTH}vw`, background: SIDE_COLOR, transformOrigin: '0 0' }} />
        ))}
      </div>
    </div>
  )
}