import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import CheckMark from './CheckMark'
import { letter } from '../data/letter'

/** Падающие подарки: положение по горизонтали, размер, скорость и задержка */
const RAIN = [
  { left: '3%', size: 34, delay: '0s', duration: '9s', opacity: 0.5 },
  { left: '12%', size: 26, delay: '2.6s', duration: '12s', opacity: 0.4 },
  { left: '21%', size: 44, delay: '1.2s', duration: '10.5s', opacity: 0.55 },
  { left: '33%', size: 24, delay: '4.1s', duration: '13s', opacity: 0.38 },
  { left: '44%', size: 38, delay: '0.7s', duration: '11.5s', opacity: 0.5 },
  { left: '55%', size: 28, delay: '3.3s', duration: '9.5s', opacity: 0.42 },
  { left: '66%', size: 46, delay: '1.9s', duration: '12.5s', opacity: 0.55 },
  { left: '77%', size: 25, delay: '5s', duration: '10s', opacity: 0.38 },
  { left: '87%', size: 36, delay: '2.2s', duration: '13.5s', opacity: 0.48 },
  { left: '95%', size: 28, delay: '3.9s', duration: '11s', opacity: 0.4 },
]

/** Подарки и акции: жёлтая полоса, дождь из подарков и три пункта с галочками */
export default function GiftsBlock() {
  const { img, items } = letter.gifts

  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        py: { xs: 4, sm: 5.5 },
        // жёлтый разгорается от прозрачных краёв к середине — как в блоке с галочками
        background:
          'linear-gradient(90deg,' +
          ' rgba(250,228,150,0) 0%,' +
          ' rgba(250,228,150,.45) 16%,' +
          ' rgba(249,219,116,1) 50%,' +
          ' rgba(250,228,150,.45) 84%,' +
          ' rgba(250,228,150,0) 100%)',
        '@keyframes giftFall': {
          '0%': { transform: 'translateY(-140%) rotate(-15deg)' },
          '100%': { transform: 'translateY(260%) rotate(200deg)' },
        },
        '@media (prefers-reduced-motion: reduce)': {
          '& .falling-gift': { animation: 'none', top: '18%' },
        },
      }}
    >
      {RAIN.map((g) => (
        <Box
          key={g.left}
          className="falling-gift"
          component="img"
          src={img}
          alt=""
          aria-hidden
          sx={{
            position: 'absolute',
            top: 0,
            left: g.left,
            width: { xs: Math.round(g.size * 0.62), sm: g.size },
            height: 'auto',
            opacity: g.opacity,
            pointerEvents: 'none',
            animation: `giftFall ${g.duration} linear ${g.delay} infinite`,
          }}
        />
      ))}

      <Box
        sx={{
          position: 'relative',
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
          gap: { xs: 2, sm: 3 },
          px: { xs: 1.5, sm: 3 },
          maxWidth: 1180,
          mx: 'auto',
        }}
      >
        {items.map((item) => (
          <Stack
            key={item.bold}
            direction="row"
            spacing={1.5}
            sx={{ alignItems: 'center', justifyContent: { xs: 'flex-start', sm: 'center' } }}
          >
            <CheckMark />
            <Typography
              component="p"
              sx={{
                fontFamily: (t) => t.typography.h3.fontFamily,
                fontSize: { xs: 14.5, sm: 15, md: 15.5 },
                lineHeight: 1.35,
                color: '#1c1c1c',
              }}
            >
              <Box component="strong" sx={{ fontWeight: 800 }}>
                {item.bold}
              </Box>
              <Box component="span" sx={{ fontWeight: 500 }}>
                {item.rest}
              </Box>
            </Typography>
          </Stack>
        ))}
      </Box>
    </Box>
  )
}
