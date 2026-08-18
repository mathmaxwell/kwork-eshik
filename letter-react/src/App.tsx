import Box from '@mui/material/Box'

import LetterLayout from './components/LetterLayout'
import Section from './components/Section'
import Benefits from './components/Benefits'
import HeroHeader from './components/HeroHeader'
import Greeting from './components/Greeting'
import NoticeBanner from './components/NoticeBanner'
import SectionTitle from './components/SectionTitle'
import Paragraph from './components/Paragraph'
import OfferCard from './components/OfferCard'
import HighlightCard from './components/HighlightCard'
import GuaranteeNote from './components/GuaranteeNote'
import FenceList from './components/FenceList'
import PhotoCard from './components/PhotoCard'
import GiftsBlock from './components/GiftsBlock'
import PriceList from './components/PriceList'
import ContactsBlock from './components/ContactsBlock'
import LetterFooter from './components/LetterFooter'

import { letter } from './data/letter'

/** Адрес получателя: ?email=... из адресной строки, иначе значение по умолчанию */
function useRecipient() {
  const fromUrl = new URLSearchParams(window.location.search).get('email')
  return fromUrl?.trim() || letter.recipient
}

export default function App() {
  const recipient = useRecipient()

  return (
    <LetterLayout>
      <HeroHeader />

      <Benefits />

      <Section>
        <Greeting email={recipient} />
      </Section>

      <NoticeBanner>{letter.notice1}</NoticeBanner>

      <Section>
        <Paragraph>{letter.market}</Paragraph>
      </Section>

      <Section tone="gold" decor>
        <SectionTitle>{letter.offer.title}</SectionTitle>
        <Paragraph size={{ xs: 16, sm: 18 }}>{letter.offer.lead}</Paragraph>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: { xs: 2.5, sm: 3.5 },
            maxWidth: 1180,
            mx: 'auto',
            px: { xs: 1, sm: 1.5 },
            mt: { xs: 3, sm: 4 },
          }}
        >
          {letter.offer.rows.map((row, i) => (
            <OfferCard key={row.img} img={row.img} alt={row.alt} text={row.text} index={i + 1} />
          ))}
        </Box>

        <HighlightCard bg={letter.exclusive.bg}>{letter.exclusive.text}</HighlightCard>
      </Section>

      <Section tone="soft">
        <SectionTitle>{letter.fences.title}</SectionTitle>
        <Paragraph>{letter.fences.lead}</Paragraph>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: { xs: 2, sm: 3 },
            maxWidth: 1180,
            mx: 'auto',
            px: { xs: 1, sm: 1.5 },
            mt: { xs: 3, sm: 4 },
          }}
        >
          <Box sx={{ gridRow: { md: 'span 2' } }}>
            <FenceList items={letter.fences.items} />
          </Box>

          {[
            [0, 1],
            [2, 3],
            [4, 5],
          ].map((pair, row) => (
            <Box
              key={pair[0]}
              sx={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: { xs: 1.5, sm: 2 },
                // последняя пара занимает всю ширину нижней строки
                gridColumn: row === 2 ? { md: 'span 2' } : undefined,
              }}
            >
              {pair.map((i) => (
                <PhotoCard
                  key={letter.fences.items[i].name}
                  img={letter.fences.items[i].img}
                  alt={letter.fences.items[i].alt}
                  title={letter.fences.items[i].name}
                  price={letter.fences.items[i].price}
                  badge={letter.fences.items[i].badge}
                />
              ))}
            </Box>
          ))}
        </Box>
      </Section>

      <SectionTitle>
        {letter.gifts.title.map((line) => (
          <Box component="span" key={line} sx={{ display: 'block' }}>
            {line}
          </Box>
        ))}
      </SectionTitle>
      <GiftsBlock />

      <Section tone="gold">
        <SectionTitle small>{letter.prices.title}</SectionTitle>
        <Paragraph>{letter.prices.lead}</Paragraph>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: { xs: 2, sm: 3 },
            maxWidth: 1180,
            mx: 'auto',
            px: { xs: 1, sm: 1.5 },
            mt: { xs: 3, sm: 4 },
          }}
        >
          <Box sx={{ gridRow: { md: 'span 2' } }}>
            <PriceList groups={letter.prices.groups} />
          </Box>

          {[
            [0, 1],
            [2, 3],
          ].map((pair) => (
            <Box
              key={pair[0]}
              sx={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: { xs: 1.5, sm: 2 },
              }}
            >
              {pair.map((i) => {
                const group = letter.prices.groups[i]
                return (
                  <PhotoCard
                    key={group.title}
                    img={group.img}
                    alt={group.alt}
                    title={group.title}
                    price={`от ${group.rows[0].price}`}
                  />
                )
              })}
            </Box>
          ))}
        </Box>
      </Section>

      <Section decor>
        <ContactsBlock />
      </Section>

      <Section tone="gold" decor>
        <SectionTitle>{letter.deferred.title}</SectionTitle>

        <HighlightCard bg={letter.deferred.bg}>{letter.deferred.text}</HighlightCard>

        <Paragraph size={{ xs: 16, sm: 18.5 }} sx={{ mt: { xs: 2.5, sm: 3.5 }, fontWeight: 600 }}>
          {letter.deferred.questions}
        </Paragraph>

        <GuaranteeNote>{letter.deferred.guarantee}</GuaranteeNote>
      </Section>

      <LetterFooter />
    </LetterLayout>
  )
}
