import Box from '@mui/material/Box'
import GiftDecor from './GiftDecor'
import type { ReactNode } from 'react'
import { colors } from '../theme'

type Tone = 'plain' | 'soft' | 'tint' | 'gold'

const TONES: Record<Tone, string> = {
  plain: colors.bgPlain,
  soft: colors.bgSoft,
  tint: colors.bgTint,
  // фирменный жёлтый: сверху почти белый, к низу тёплое золото
  gold: 'linear-gradient(180deg, #fffdf4 0%, #fdf3d2 45%, #f9e6ae 100%)',
}

interface Props {
  tone?: Tone
  /** подарки-украшения по краям блока */
  decor?: boolean
  children: ReactNode
}

/** Полоса письма со своим фоном — чтобы соседние блоки отличались друг от друга */
export default function Section({ tone = 'plain', decor = false, children }: Props) {
  const value = TONES[tone]
  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        background: value,
        py: tone === 'gold' ? { xs: 3, sm: 5 } : { xs: 1.5, sm: 2.5 },
      }}
    >
      {decor && <GiftDecor />}
      <Box sx={{ position: 'relative', zIndex: 1 }}>{children}</Box>
    </Box>
  )
}
