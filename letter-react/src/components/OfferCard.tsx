import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { colors } from '../theme'

interface Props {
  img: string
  alt: string
  text: string
  /** порядковый номер — цифра в золотом круге на отбивке */
  index: number
}

/** Карточка блока «Наше предложение»: фото, золотая отбивка, номер, текст */
export default function OfferCard({ img, alt, text, index }: Props) {
  return (
    <Box
      sx={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 3,
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #ffffff 0%, #fffdf6 100%)',
        border: '1px solid rgba(226,174,43,.55)',
        boxShadow: '0 10px 26px rgba(150,110,20,.16)',
      }}
    >
      <Box
        component="img"
        src={img}
        alt={alt}
        loading="lazy"
        sx={{ display: 'block', width: '100%', height: { xs: 190, sm: 225 }, objectFit: 'cover' }}
      />

      {/* золотая отбивка под фото */}
      <Box
        sx={{
          height: 7,
          background: 'linear-gradient(90deg, #dfa72a 0%, #fff0b6 35%, #f4cf6a 65%, #dfa72a 100%)',
        }}
      />

      {/* номер карточки */}
      <Box
        sx={{
          position: 'absolute',
          top: { xs: 162, sm: 197 },
          right: 22,
          width: 56,
          height: 56,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(180deg, #fff8dc 0%, #f4cf6a 55%, #dda320 100%)',
          border: '3px solid #fff',
          boxShadow: '0 6px 16px rgba(150,110,20,.30)',
        }}
      >
        <Typography
          sx={{
            fontFamily: (t) => t.typography.h3.fontFamily,
            fontSize: 23,
            fontWeight: 800,
            color: colors.green,
          }}
        >
          {index}
        </Typography>
      </Box>

      <Typography
        sx={{
          px: { xs: 3, sm: 3.5 },
          pt: { xs: 3, sm: 3.5 },
          pb: { xs: 3, sm: 3.5 },
          pr: { xs: 3, sm: 6.5 },
          fontSize: { xs: 15.5, sm: 16.5 },
          lineHeight: 1.65,
          color: 'text.secondary',
        }}
      >
        {text}
      </Typography>
    </Box>
  )
}
