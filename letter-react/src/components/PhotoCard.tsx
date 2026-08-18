import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { colors } from '../theme'

interface Props {
  img: string
  alt: string
  /** название — золотой лентой в левом верхнем углу */
  title: string
  /** цена лентой в левом нижнем углу */
  price: string
  /** необязательный бейдж в правом верхнем углу */
  badge?: string
}

/** Фотокарточка с красной лентой цены — общая для заборов, ворот и автоматики */
export default function PhotoCard({ img, alt, title, price, badge }: Props) {
  return (
    <Box
      role="img"
      aria-label={alt}
      sx={{
        position: 'relative',
        minHeight: { xs: 150, sm: 180 },
        borderRadius: 2.5,
        overflow: 'hidden',
        border: '1px solid rgba(226,174,43,.55)',
        boxShadow: '0 8px 20px rgba(150,110,20,.16)',
        backgroundImage: `url(${img})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* название лентой в левом верхнем углу */}
      <Typography
        sx={{
          position: 'absolute',
          left: 0,
          top: 14,
          pl: { xs: 1.25, sm: 1.75 },
          pr: { xs: 2.25, sm: 3 },
          py: { xs: 0.5, sm: 0.7 },
          fontFamily: (t) => t.typography.h3.fontFamily,
          fontSize: { xs: 12, sm: 15 },
          fontWeight: 800,
          lineHeight: 1.25,
          color: '#2a1e00',
          maxWidth: { xs: '94%', sm: 'none' },
          whiteSpace: { xs: 'normal', sm: 'nowrap' },
          background: 'linear-gradient(180deg, #fff6d4 0%, #f4cf6a 55%, #dda320 100%)',
          clipPath: 'polygon(0 0, 100% 0, calc(100% - 14px) 100%, 0 100%)',
          boxShadow: '0 6px 14px rgba(0,0,0,.3)',
        }}
      >
        {title}
      </Typography>

      {badge && (
        <Typography
          sx={{
            position: 'absolute',
            right: 10,
            bottom: 14,
            px: 1.25,
            py: 0.35,
            borderRadius: 1,
            fontSize: 12,
            fontWeight: 800,
            color: '#3a2a00',
            background: 'linear-gradient(180deg, #fff5cf 0%, #f2c74f 100%)',
            boxShadow: '0 3px 8px rgba(0,0,0,.25)',
          }}
        >
          {badge}
        </Typography>
      )}

      <Typography
        sx={{
          position: 'absolute',
          left: 0,
          bottom: 14,
          pl: { xs: 1.25, sm: 1.75 },
          pr: { xs: 2.25, sm: 3 },
          py: { xs: 0.6, sm: 0.85 },
          fontFamily: (t) => t.typography.h3.fontFamily,
          fontSize: { xs: 13.5, sm: 15.5 },
          fontWeight: 800,
          color: '#fff',
          whiteSpace: 'nowrap',
          background: `linear-gradient(180deg, #ff2a3c 0%, ${colors.red} 55%, #b8000f 100%)`,
          clipPath: 'polygon(0 0, 100% 0, calc(100% - 14px) 100%, 0 100%)',
          boxShadow: '0 6px 14px rgba(0,0,0,.35)',
        }}
      >
        {price}
      </Typography>
    </Box>
  )
}
