import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

/** Широкая карта-акцент: фото на фоне, золотая оправа, текст внутри */
export default function HighlightCard({ bg, children }: { bg: string; children: React.ReactNode }) {
  return (
    <Box sx={{ maxWidth: 1180, mx: 'auto', mt: { xs: 3, sm: 4.5 }, px: { xs: 1, sm: 1.5 } }}>
      {/* золотая оправа */}
      <Box
        sx={{
          borderRadius: 3.5,
          p: { xs: '4px', sm: '6px' },
          background: 'linear-gradient(135deg, #f6d97e 0%, #d9a428 45%, #f8e6a8 100%)',
          boxShadow: '0 18px 44px rgba(120,86,10,.28)',
        }}
      >
        <Box
          sx={{
            position: 'relative',
            borderRadius: 3,
            overflow: 'hidden',
            minHeight: { xs: 260, sm: 320 },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            px: { xs: 3, sm: 8 },
            py: { xs: 5, sm: 7 },
            textAlign: 'center',
            color: '#fff',
            backgroundImage: `linear-gradient(160deg, rgba(18,14,4,.72) 0%, rgba(18,20,10,.5) 55%, rgba(18,14,4,.72) 100%), url(${bg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* тонкая золотая линия внутри */}
          <Box
            sx={{
              position: 'absolute',
              inset: 12,
              border: '1px solid rgba(246,217,126,.5)',
              borderRadius: 2,
              pointerEvents: 'none',
            }}
          />

          <Typography
            sx={{
              position: 'relative',
              maxWidth: 920,
              fontSize: { xs: 16.5, sm: 20.5 },
              lineHeight: 1.62,
              fontWeight: 500,
              textShadow: '0 2px 12px rgba(0,0,0,.55)',
            }}
          >
            {children}
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}
