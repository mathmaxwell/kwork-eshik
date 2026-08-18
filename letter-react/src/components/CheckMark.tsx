import Box from '@mui/material/Box'
import { colors } from '../theme'

/**
 * Галочка в зелёном кольце — векторная копия значка из primer.png:
 * красный росчерк переменной толщины выходит за кольцо вправо вверх.
 */
export default function CheckMark({ size = 58 }: { size?: number }) {
  return (
    <Box
      component="svg"
      viewBox="0 0 80 80"
      role="presentation"
      sx={{ width: size, height: size, flexShrink: 0, display: 'block', overflow: 'visible' }}
    >
      {/* кольцо */}
      <circle cx="38" cy="42" r="27.5" fill="none" stroke={colors.green} strokeWidth="6" />

      {/* галка: кистевой росчерк, широкий на изломе и острый к концам */}
      <path
        d="M11.16 37.84 L33.87 65.86 L71.23 3.86 Q71.14 1.36 68.77 2.14 L32.13 46.14 L14.84 34.16 Q11.30 34.30 11.16 37.84 Z"
        fill={colors.red}
      />
    </Box>
  )
}
