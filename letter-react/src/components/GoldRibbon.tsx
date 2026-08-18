import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

/**
 * main  — большая лента шапки письма
 * small — узкая лента под ней
 * card  — шапка карточки (названия заборов)
 */
type Variant = 'main' | 'small' | 'card'

interface Props {
  children: React.ReactNode
  variant?: Variant
}

/** глубина «ласточкиного хвоста» на концах ленты шапки письма */
const CUT = 34

/** светлое лимонное золото — большая лента и шапки карточек */
const GOLD = 'linear-gradient(180deg, #fff8d2 0%, #f7dc85 42%, #e2ae2b 100%)'
/** тёплый янтарь — узкая лента, чтобы две ленты шапки не сливались */
const AMBER = 'linear-gradient(180deg, #ffe7a4 0%, #efbf51 48%, #cf8f10 100%)'

/** Золотая лента с чёрным текстом — как в верхней части primer.png */
export default function GoldRibbon({ children, variant = 'main' }: Props) {
  const isCard = variant === 'card'
  const isSmall = variant === 'small'
  const clip = `polygon(0 0, 100% 0, calc(100% - ${CUT}px) 50%, 100% 100%, 0 100%, ${CUT}px 50%)`

  const text = (
    <Typography
      component="p"
      sx={{
        fontFamily: (t) => t.typography.h3.fontFamily,
        fontSize: isCard
          ? { xs: 13, sm: 14.5 }
          : isSmall
            ? { xs: 15, sm: 20 }
            : { xs: 20, sm: 30, md: 34 },
        fontWeight: isSmall ? 700 : 800,
        letterSpacing: '-0.01em',
        lineHeight: isCard ? 1.2 : 1.25,
        color: '#14110b',
        textShadow: '0 1px 0 rgba(255,255,255,.5)',
      }}
    >
      {children}
    </Typography>
  )

  // Шапка карточки — ровная золотая полоса без «хвостов»:
  // её верхние углы скругляются вместе с карточкой (у карточки overflow: hidden),
  // поэтому острые вырезы ленты здесь не используются.
  if (isCard) {
    return (
      <Box
        sx={{
          background: GOLD,
          borderBottom: '2px solid #c9962a',
          px: 1.5,
          py: { xs: 0.7, sm: 0.85 },
          textAlign: 'center',
        }}
      >
        {text}
      </Box>
    )
  }

  return (
    <Box sx={{ position: 'relative', maxWidth: 1180, mx: 'auto', px: { xs: 1, sm: 2 } }}>
      {/* хвостики ленты, уходящие вниз по краям */}
      {(['left', 'right'] as const).map((side) => (
        <Box
          key={side}
          sx={{
            position: 'absolute',
            [side]: { xs: 0, sm: 8 },
            bottom: -12,
            width: 30,
            height: 22,
            bgcolor: '#b8871c',
            clipPath:
              side === 'left'
                ? 'polygon(0 0, 100% 0, 100% 55%, 0 100%)'
                : 'polygon(0 0, 100% 0, 100% 100%, 0 55%)',
            zIndex: 0,
          }}
        />
      ))}

      {/* тёмная обводка */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          bgcolor: isSmall ? '#a97614' : '#c9962a',
          clipPath: clip,
          p: '3px',
        }}
      >
        {/* золотое тело ленты */}
        <Box
          sx={{
            background: isSmall ? AMBER : GOLD,
            clipPath: clip,
            px: { xs: `${CUT + 6}px`, sm: `${CUT + 26}px` },
            py: isSmall ? { xs: 1, sm: 1.25 } : { xs: 1.5, sm: 2.25 },
            textAlign: 'center',
          }}
        >
          {text}
        </Box>
      </Box>
    </Box>
  )
}
