import { motion, useReducedMotion } from 'framer-motion'
import { VIEWPORT_ONCE } from '../../lib/motion'

/**
 * GEÇİCİ GÖRSEL: Hizmet alanlarının tek bir markada buluştuğunu anlatan
 * soyut düğüm diyagramı. Gerçek ekip/stüdyo görseli hazır olduğunda
 * değiştirilebilir.
 */
const NODES = [
  { x: 60, y: 150, r: 7, label: 'Web' },
  { x: 190, y: 60, r: 8, label: 'Tasarım' },
  { x: 200, y: 220, r: 7, label: 'İçerik' },
  { x: 340, y: 140, r: 11, label: 'Marka' },
  { x: 470, y: 70, r: 7, label: 'Reklam' },
  { x: 480, y: 220, r: 8, label: 'Sosyal Medya' },
]

const EDGES: Array<[number, number]> = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 3],
  [3, 4],
  [3, 5],
  [4, 5],
]

export function SystemDiagram({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion()

  return (
    <div
      role="img"
      aria-label="Web, tasarım, içerik, reklam ve sosyal medya çalışmalarının tek bir markada birleştiğini gösteren temsilî diyagram"
      className={`overflow-hidden rounded-xl border border-line bg-white ${className ?? ''}`}
    >
      <svg viewBox="0 0 540 280" className="h-auto w-full" aria-hidden="true">
        {EDGES.map(([a, b], i) => (
          <motion.line
            key={i}
            x1={NODES[a].x}
            y1={NODES[a].y}
            x2={NODES[b].x}
            y2={NODES[b].y}
            stroke="rgba(10,10,10,0.18)"
            strokeWidth="1"
            strokeDasharray="4 4"
            initial={reduceMotion ? undefined : { pathLength: 0, opacity: 0 }}
            whileInView={reduceMotion ? undefined : { pathLength: 1, opacity: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.9, delay: 0.15 + i * 0.08, ease: 'easeOut' }}
          />
        ))}
        {NODES.map((node, i) => (
          <motion.g
            key={i}
            initial={reduceMotion ? undefined : { opacity: 0, scale: 0.6 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, delay: i * 0.08, ease: 'easeOut' }}
            style={{ transformOrigin: `${node.x}px ${node.y}px` }}
          >
            <circle cx={node.x} cy={node.y} r={node.r + 7} fill="rgba(23,107,255,0.08)" />
            <circle
              cx={node.x}
              cy={node.y}
              r={node.r}
              fill={i === 3 ? '#176bff' : '#ffffff'}
              stroke={i === 3 ? '#176bff' : 'rgba(10,10,10,0.3)'}
              strokeWidth="1.5"
            />
            <text
              x={node.x}
              y={node.y + node.r + 22}
              textAnchor="middle"
              fontSize="11"
              fontWeight={i === 3 ? 700 : 500}
              fill={i === 3 ? '#0a0a0a' : '#5f6368'}
            >
              {node.label}
            </text>
          </motion.g>
        ))}
      </svg>
    </div>
  )
}
