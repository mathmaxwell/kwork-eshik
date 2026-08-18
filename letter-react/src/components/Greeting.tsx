import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { colors } from '../theme'
import { letter } from '../data/letter'

/** Приветствие с подстановкой адреса получателя */
export default function Greeting({ email }: { email: string }) {
  const { hello, tail, text } = letter.greeting

  return (
    <Box sx={{ px: { xs: 1, sm: 1.5 }, pt: 3, pb: 1, textAlign: 'center' }}>
      <Typography sx={{ fontSize: { xs: 15, sm: 16 } }}>
        {hello},{' '}
        <Box component="span" sx={{ color: colors.red, fontWeight: 800, wordBreak: 'break-word' }}>
          {email}
        </Box>
        {tail}
      </Typography>
      <Typography sx={{ fontSize: { xs: 15, sm: 16 }, mt: 1 }}>{text}</Typography>
    </Box>
  )
}
