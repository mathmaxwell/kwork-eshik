import Typography from '@mui/material/Typography'
import type { SxProps, Theme } from '@mui/material/styles'

interface Props {
  children: React.ReactNode
  center?: boolean
  size?: number | Record<string, number>
  sx?: SxProps<Theme>
}

/** Обычный текстовый абзац письма с боковыми полями */
export default function Paragraph({ children, center = true, size, sx }: Props) {
  return (
    <Typography
      component="p"
      sx={{
        px: { xs: 1, sm: 1.5 },
        py: 1,
        textAlign: center ? 'center' : 'left',
        fontSize: size ?? { xs: 15, sm: 16 },
        color: 'text.primary',
        ...sx,
      }}
    >
      {children}
    </Typography>
  )
}
