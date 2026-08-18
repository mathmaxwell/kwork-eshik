import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import CheckMark from './CheckMark'
import { letter } from '../data/letter'

/** Три плюса с галочками в зелёном кольце — как в верхней части primer.png */
export default function Benefits() {
  return (
    <Box
      sx={{
        // жёлтый разгорается от прозрачных краёв к насыщенной середине
        background:
          'linear-gradient(90deg,' +
          ' rgba(250,228,150,0) 0%,' +
          ' rgba(250,228,150,.45) 16%,' +
          ' rgba(249,219,116,1) 50%,' +
          ' rgba(250,228,150,.45) 84%,' +
          ' rgba(250,228,150,0) 100%)',
        py: { xs: 2.5, sm: 3 },
      }}
    >
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
          gap: { xs: 2, sm: 3 },
          px: { xs: 1.5, sm: 3 },
          maxWidth: 1180,
          mx: 'auto',
        }}
      >
        {letter.benefits.map((item) => (
          <Stack
            key={item.line1}
            direction="row"
            spacing={1.5}
            sx={{ alignItems: 'center', justifyContent: { xs: 'flex-start', sm: 'center' } }}
          >
            <CheckMark />

            <Typography
              component="p"
              sx={{
                fontFamily: (t) => t.typography.h3.fontFamily,
                fontSize: { xs: 15, sm: 15.5, md: 16.5 },
                fontWeight: 700,
                lineHeight: 1.3,
                color: '#1c1c1c',
              }}
            >
              {item.line1}
              <br />
              {item.line2}
            </Typography>
          </Stack>
        ))}
      </Box>
    </Box>
  )
}
