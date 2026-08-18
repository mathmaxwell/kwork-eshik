import type { ReactNode } from 'react'
import Box from '@mui/material/Box'

/** Письмо во всю ширину окна, без боковых полей */
export default function LetterLayout({ children }: { children: ReactNode }) {
  return (
    <Box
      sx={{ width: '100%', minHeight: '100vh', bgcolor: 'background.paper', overflowX: 'hidden' }}
    >
      {children}
    </Box>
  )
}
