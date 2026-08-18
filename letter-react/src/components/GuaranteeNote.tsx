import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import VerifiedIcon from '@mui/icons-material/Verified'
import { colors } from '../theme'

/** Плашка с гарантией — акцент в конце письма */
export default function GuaranteeNote({ children }: { children: React.ReactNode }) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: { xs: 1.5, sm: 2.5 },
        maxWidth: 940,
        mx: 'auto',
        mt: { xs: 2.5, sm: 3.5 },
        px: { xs: 2.5, sm: 4 },
        py: { xs: 2.5, sm: 3 },
        borderRadius: 3,
        background: 'linear-gradient(180deg, #ffffff 0%, #fffdf6 100%)',
        border: '1px solid rgba(226,174,43,.55)',
        boxShadow: '0 10px 26px rgba(150,110,20,.16)',
      }}
    >
      <VerifiedIcon sx={{ fontSize: { xs: 38, sm: 48 }, color: colors.green, flexShrink: 0 }} />
      <Typography
        sx={{
          fontFamily: (t) => t.typography.h3.fontFamily,
          fontSize: { xs: 16, sm: 19 },
          fontWeight: 700,
          lineHeight: 1.45,
          color: colors.red,
        }}
      >
        {children}
      </Typography>
    </Box>
  )
}
