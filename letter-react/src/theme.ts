import { createTheme } from '@mui/material/styles'

/** Палитра исходного письма */
export const colors = {
  green: '#0a6b53', // плашки-напоминалки
  greenFooter: '#064033', // подвал — темнее плашек, чтобы низ не сливался с ними
  greenDark: '#223809', // запасной фон под фото
  red: '#e60013', // цены и акценты
  yellow: '#ffff00',
  page: '#f2f2f2',
  gold: '#c8a24a',
  // чередование фонов, чтобы соседние блоки отличались
  bgPlain: '#ffffff',
  bgSoft: '#f7f4ee',
  bgTint: '#eef3f1',
} as const

const HEADINGS = "'Montserrat Variable', Montserrat, 'Helvetica Neue', Arial, sans-serif"
const BODY = "'Inter Variable', Inter, 'Helvetica Neue', Arial, sans-serif"

/** Ширина письма, как в исходной табличной вёрстке */
export const LETTER_WIDTH = 600

const theme = createTheme({
  palette: {
    primary: { main: colors.green, contrastText: '#ffffff' },
    secondary: { main: colors.red, contrastText: '#ffffff' },
    background: { default: colors.page, paper: '#ffffff' },
    text: { primary: '#000000', secondary: '#3a3a3a' },
  },
  typography: {
    // Inter — для текста (крупная высота строчных, хорошо читается),
    // Montserrat — для заголовков и лент
    fontFamily: BODY,
    h1: { fontFamily: HEADINGS, fontSize: 36, fontWeight: 800, lineHeight: 1.2 },
    h2: { fontFamily: HEADINGS, fontSize: 34, fontWeight: 800, lineHeight: 1.25 },
    h3: { fontFamily: HEADINGS, fontSize: 28, fontWeight: 700, lineHeight: 1.3 },
    h4: { fontFamily: HEADINGS, fontSize: 24, fontWeight: 700, lineHeight: 1.35 },
    h5: { fontFamily: HEADINGS, fontSize: 22, fontWeight: 700, lineHeight: 1.4 },
    h6: { fontFamily: HEADINGS, fontSize: 18, fontWeight: 700, lineHeight: 1.4 },
    body1: { fontSize: 16.5, lineHeight: 1.62 },
    body2: { fontSize: 14.5, lineHeight: 1.6 },
    caption: { fontSize: 12.5, lineHeight: 1.6 },
    button: { fontFamily: HEADINGS, textTransform: 'none', fontWeight: 700 },
  },
  shape: { borderRadius: 10 },
  components: {
    MuiLink: {
      defaultProps: { underline: 'hover' },
      styleOverrides: { root: { color: colors.red, fontWeight: 800 } },
    },
    MuiButton: { defaultProps: { disableElevation: true } },
  },
})

export default theme
