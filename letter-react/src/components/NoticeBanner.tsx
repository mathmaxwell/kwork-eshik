import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import CampaignIcon from '@mui/icons-material/Campaign'
import { colors } from '../theme'

/** Зелёная плашка-«напоминалка» (в исходнике собиралась из четырёх PNG) */
export default function NoticeBanner({ children }: { children: React.ReactNode }) {
  return (
    <Box sx={{ py: 2 }}>
      <Stack
        direction="row"
        spacing={1.5}
        sx={{
          alignItems: 'center',
          bgcolor: colors.green,
          color: '#fff',
          borderRadius: 0,
          px: { xs: 2, sm: 3 },
          py: { xs: 2, sm: 2.5 },
          boxShadow: '0 4px 14px rgba(8,85,66,.25)',
          borderLeft: `4px solid ${colors.gold}`,
        }}
      >
        <CampaignIcon sx={{ fontSize: 32, flexShrink: 0, opacity: 0.9 }} />
        <Typography sx={{ fontSize: { xs: 15, sm: 17 }, lineHeight: 1.45 }}>{children}</Typography>
      </Stack>
    </Box>
  )
}
