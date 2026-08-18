import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import type { Fence } from '../data/letter'

/** Левая карточка сетки: список всех видов заборов — название и описание */
export default function FenceList({ items }: { items: Fence[] }) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        height: '100%',
        gap: { xs: 1.25, sm: 1.4 },
        px: { xs: 2.5, sm: 3 },
        py: { xs: 2.5, sm: 3 },
        borderRadius: 3,
        background: 'linear-gradient(180deg, #ffffff 0%, #fffdf6 100%)',
        border: '1px solid rgba(226,174,43,.55)',
        boxShadow: '0 10px 26px rgba(150,110,20,.16)',
      }}
    >
      {items.map((fence, i) => (
        <Box
          key={fence.name}
          sx={{
            pb: { xs: 1.25, sm: 1.4 },
            borderBottom: i === items.length - 1 ? 'none' : '1px solid rgba(226,174,43,.35)',
          }}
        >
          <Typography
            sx={{
              fontFamily: (t) => t.typography.h3.fontFamily,
              fontSize: { xs: 15.5, sm: 16.5 },
              fontWeight: 700,
              color: 'text.primary',
              mb: 0.25,
            }}
          >
            {fence.name}
          </Typography>
          <Typography
            sx={{ fontSize: { xs: 13, sm: 13.5 }, lineHeight: 1.45, color: 'text.secondary' }}
          >
            {fence.text}
          </Typography>
        </Box>
      ))}
    </Box>
  )
}
