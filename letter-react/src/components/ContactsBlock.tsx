import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import CallIcon from '@mui/icons-material/Call'
import EmailIcon from '@mui/icons-material/Email'
import { colors } from '../theme'
import { letter } from '../data/letter'

/** Телефон и почта с кнопками действия */
export default function ContactsBlock() {
  const { phone, phoneHref, email, text } = letter.contacts

  return (
    <Box
      sx={{
        maxWidth: 940,
        mx: 'auto',
        px: { xs: 2.5, sm: 5 },
        py: { xs: 3, sm: 4 },
        textAlign: 'center',
        borderRadius: 3,
        background: 'linear-gradient(180deg, #ffffff 0%, #fffdf6 100%)',
        border: '1px solid rgba(226,174,43,.55)',
        boxShadow: '0 10px 26px rgba(150,110,20,.16)',
      }}
    >
      <Typography sx={{ fontSize: { xs: 15.5, sm: 17.5 }, mb: 2.5 }}>{text}</Typography>

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={1.5}
        sx={{ justifyContent: 'center', alignItems: 'stretch' }}
      >
        <Button
          href={phoneHref}
          variant="contained"
          color="secondary"
          size="large"
          startIcon={<CallIcon />}
          sx={{
            fontSize: { xs: 16, sm: 18 },
            px: 3.5,
            py: 1.25,
            borderRadius: 2,
            boxShadow: '0 8px 18px rgba(198,0,20,.28)',
          }}
        >
          {phone}
        </Button>
        <Button
          href={`mailto:${email}`}
          variant="outlined"
          size="large"
          startIcon={<EmailIcon />}
          sx={{
            fontSize: { xs: 14, sm: 15.5 },
            px: 3.5,
            py: 1.25,
            borderRadius: 2,
            borderWidth: 2,
            borderColor: colors.green,
            color: colors.green,
            bgcolor: '#fff',
          }}
        >
          {email}
        </Button>
      </Stack>
    </Box>
  )
}
