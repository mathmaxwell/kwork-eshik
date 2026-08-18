import Box from '@mui/material/Box'
import GoldRibbon from './GoldRibbon'
import { colors } from '../theme'
import { letter } from '../data/letter'

/**
 * Шапка: крупное фото во всю ширину.
 * Большая лента лежит на фото, узкая — на его нижней границе:
 * половина ленты на фото, половина уже за ним (как в primer.png).
 */
export default function HeroHeader() {
  const { bg, ribbon, ribbonSmall } = letter.hero

  return (
    <Box component="header" sx={{ pb: { xs: 3, sm: 4 } }}>
      <Box
        sx={{
          minHeight: { xs: 340, sm: 460, md: 560 },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          py: { xs: 3, sm: 5 },
          backgroundImage: `url(${bg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <GoldRibbon>
          {ribbon.before}
          <Box component="span" sx={{ color: colors.red, fontWeight: 800 }}>
            {ribbon.accent}
          </Box>
          {ribbon.after}
        </GoldRibbon>
      </Box>

      {/* узкая лента наполовину заходит на фото */}
      <Box sx={{ position: 'relative', zIndex: 2, mt: { xs: '-34px', sm: '-28px' } }}>
        <GoldRibbon variant="small">
          {ribbonSmall.before}
          <Box component="span" sx={{ color: colors.red, fontWeight: 800 }}>
            {ribbonSmall.accent}
          </Box>
        </GoldRibbon>
      </Box>
    </Box>
  )
}
