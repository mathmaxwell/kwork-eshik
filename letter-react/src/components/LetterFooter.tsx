import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import { colors } from '../theme'
import { letter } from '../data/letter'

/** Подвал письма: причина рассылки и отписка */
export default function LetterFooter() {
  const { text, site, tail, unsubscribe } = letter.footer

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: colors.greenFooter,
        color: '#fff',
        px: { xs: 1.5, sm: 2 },
        py: 2.5,
        borderTop: '5px solid transparent',
        borderImage: 'linear-gradient(90deg, #dfa72a 0%, #fff0b6 50%, #dfa72a 100%) 1',
      }}
    >
      <Typography variant="caption" component="p" sx={{ textAlign: 'center', lineHeight: 1.6 }}>
        {text}{' '}
        <Link href={site} sx={{ color: '#ffd7d7' }}>
          {site}
        </Link>{' '}
        {tail}
      </Typography>

      <Box sx={{ textAlign: 'center', mt: 1.5 }}>
        <Link href={unsubscribe} variant="caption" sx={{ color: '#ffffff', opacity: 0.85 }}>
          Отписаться от рассылки
        </Link>
      </Box>
    </Box>
  )
}
