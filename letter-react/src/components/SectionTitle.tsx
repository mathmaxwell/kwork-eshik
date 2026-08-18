import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import { colors } from '../theme'

interface Props {
  children: React.ReactNode
  /** Мелкий заголовок 24 px вместо 28 px */
  small?: boolean
}

/** Центрированный заголовок раздела с золотой отбивкой */
export default function SectionTitle({ children, small = false }: Props) {
  return (
    <Box sx={{ px: { xs: 1, sm: 1.5 }, pt: 3, pb: 2, textAlign: 'center' }}>
      <Typography
        variant={small ? 'h4' : 'h3'}
        component="h2"
        sx={{ fontSize: small ? { xs: 20, sm: 24 } : { xs: 22, sm: 28 } }}
      >
        {children}
      </Typography>
      <Box
        sx={{
          width: 64,
          height: 3,
          bgcolor: colors.gold,
          borderRadius: 2,
          mx: 'auto',
          mt: 1.5,
        }}
      />
    </Box>
  )
}
