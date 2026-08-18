import Box from '@mui/material/Box'
import { letter } from '../data/letter'

interface Spot {
  top?: string
  bottom?: string
  left?: string
  right?: string
  size: number
  rotate: number
  opacity: number
}

/** Расстановка подарков по умолчанию — по краям блока, за содержимым */
const DEFAULT_SPOTS: Spot[] = [
  { top: '8%', left: '2%', size: 58, rotate: -14, opacity: 0.22 },
  { bottom: '10%', left: '8%', size: 38, rotate: 12, opacity: 0.18 },
  { top: '14%', right: '3%', size: 64, rotate: 16, opacity: 0.22 },
  { bottom: '8%', right: '9%', size: 40, rotate: -10, opacity: 0.18 },
]

/**
 * Маленькие подарки-украшения. Родитель должен быть position: relative
 * и overflow: hidden — подарки лежат под содержимым и не ловят клики.
 */
export default function GiftDecor({ spots = DEFAULT_SPOTS }: { spots?: Spot[] }) {
  return (
    <>
      {spots.map((s, i) => (
        <Box
          key={i}
          component="img"
          src={letter.gifts.img}
          alt=""
          aria-hidden
          sx={{
            position: 'absolute',
            top: s.top,
            bottom: s.bottom,
            left: s.left,
            right: s.right,
            width: { xs: Math.round(s.size * 0.6), sm: s.size },
            height: 'auto',
            opacity: s.opacity,
            transform: `rotate(${s.rotate}deg)`,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
      ))}
    </>
  )
}
