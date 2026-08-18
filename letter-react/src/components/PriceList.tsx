import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { colors } from '../theme'
import type { PriceGroup } from '../data/letter'

/** Список цен на ворота, калитку и автопривод — левая карточка сетки */
export default function PriceList({ groups }: { groups: PriceGroup[] }) {
  return (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: { xs: 1.5, sm: 1.75 },
        px: { xs: 2.5, sm: 3 },
        py: { xs: 2.5, sm: 3 },
        borderRadius: 3,
        background: 'linear-gradient(180deg, #ffffff 0%, #fffdf6 100%)',
        border: '1px solid rgba(226,174,43,.55)',
        boxShadow: '0 10px 26px rgba(150,110,20,.16)',
      }}
    >
      {groups.map((group, i) => (
        <Box
          key={group.title}
          sx={{
            pb: { xs: 1.5, sm: 1.75 },
            borderBottom: i === groups.length - 1 ? 'none' : '1px solid rgba(226,174,43,.35)',
          }}
        >
          <Typography
            sx={{
              fontFamily: (t) => t.typography.h3.fontFamily,
              fontSize: { xs: 15.5, sm: 16.5 },
              fontWeight: 700,
              mb: 0.75,
            }}
          >
            {group.title}
          </Typography>

          <Stack spacing={0.35}>
            {group.rows.map((row) => (
              <Stack
                key={row.size}
                direction="row"
                sx={{ justifyContent: 'space-between', alignItems: 'baseline', gap: 2 }}
              >
                <Typography sx={{ fontSize: { xs: 13.5, sm: 14.5 }, color: 'text.secondary' }}>
                  {row.size}
                </Typography>
                <Box
                  sx={{ flex: 1, borderBottom: '1px dotted rgba(0,0,0,.22)', mb: '4px' }}
                  aria-hidden
                />
                <Typography
                  sx={{
                    fontSize: { xs: 14.5, sm: 15.5 },
                    fontWeight: 800,
                    color: colors.red,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {row.price}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </Box>
      ))}
    </Box>
  )
}
