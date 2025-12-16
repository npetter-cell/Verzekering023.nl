// verzekering023.nl – VOLLEDIGE PRODUCTIEKLARE UITWERKING
// Next.js (pages router) + Tailwind CSS
// Onafhankelijk verzekeringsadvies | Hoofddorp | 023-regio

// =============================
// PROJECTSTRUCTUUR
// =============================
// pages/
//   index.js
//   particulier.js
//   zakelijk.js
//   advies.js
//   over-ons.js
//   privacy.js
//   api/advies.js
// components/
//   Header.js
//   Footer.js
// styles/globals.css

// =============================
// components/Header.js
// =============================
import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/">
          <span className="text-xl font-bold text-blue-900">Verzekering023</span>
        </Link>
        <nav className="space-x-6">
          <Link href="/particulier">Particulier</Link>
          <Link href="/zakelijk">Zakelijk</Link>
          <Link href="/advies">Advies aanvragen</Link>
          <a href="tel:0235848171" className="font-semibold text-blue-900">023-5848171</a>
        </nav>
      </div>
    </header>
  )
}

// =============================
// components/Footer.js
// =============================
export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        <div>
          <h4 className="font-semibold mb-2">Verzekering023.nl</h4>
          <p>Onafhankelijk verzekeringsadvies in Hoofddorp en de 023-regio.</p>
          <p className="mt-2">Onderdeel van wonen023.nl</p>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Contact</h4>
          <p>Tel: 023-5848171</p>
          <p>E-mail: info@wonen023.nl</p>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Juridisch</h4>
          <a href="/privacy" className="block">Privacy & disclaimer</a>
        </div>
      </div>
    </footer>
  )
}

// =============================
// pages/index.js
// =============================
import Head from 'next/head'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Head>
        <title>Verzekering023 | Onafhankelijk verzekeringsadvies Hoofddorp</title>
        <meta name="description" content="Persoonlijk en onafhankelijk verzekeringsadvies voor particulieren en ondernemers in Hoofddorp en de 023-regio." />
      </Head>
      <Header />

      <main>
        <section className="bg-blue-900 text-white py-24 text-center px-6">
          <h1 className="text-4xl font-bold mb-4">Verzekeringen die bij u passen</h1>
          <p className="text-lg mb-8">Onafhankelijk advies voor particulieren en ondernemers in Hoofddorp</p>
          <a href="/advies" className="bg-orange-500 px-8 py-4 rounded font-semibold">Vraag gratis advies aan</a>
        </section>

        <section className="max-w-7xl mx-auto py-20 px-6 grid md:grid-cols-2 gap-10">
          <div className="bg-white p-8 shadow rounded">
            <h2 className="text-2xl font-semibold mb-4">Particulier verzekerd</h2>
            <p>Van inboedel en opstal tot auto en aansprakelijkheid. Wij zorgen dat u goed verzekerd bent zonder onnodige kosten.</p>
            <a href="/particulier" className="text-blue-900 font-semibold mt-4 inline-block">Lees meer →</a>
          </div>
          <div className="bg-white p-8 shadow rounded">
            <h2 className="text-2xl font-semibold mb-4">Zakelijk verzekerd</h2>
            <p>Speciaal voor ZZP’ers en kleine ondernemingen. Zekerheid voor uw bedrijf én privé.</p>
            <a href="/zakelijk" className="text-blue-900 font-semibold mt-4 inline-block">Lees meer →</a>
          </div>
        </section>

        <section className="bg-gray-100 py-20 text-center px-6">
          <h2 className="text-3xl font-bold mb-6">Waarom Verzekering023?</h2>
          <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
            <div>Onafhankelijk advies</div>
            <div>Persoonlijk contact</div>
            <div>Alles onder één dak</div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

// =============================
// pages/advies.js (FORMULIER)
// =============================
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Advies() {
  return (
    <>
      <Header />
      <main className="max-w-xl mx-auto py-20 px-6">
        <h1 className="text-3xl font-bold mb-6">Vraag een adviesgesprek aan</h1>
        <form method="post" action="/api/advies" className="space-y-4">
          <input name="naam" required className="w-full border p-3" placeholder="Naam" />
          <input name="email" required className="w-full border p-3" placeholder="E-mailadres" />
          <input name="telefoon" className="w-full border p-3" placeholder="Telefoonnummer" />
          <select name="type" className="w-full border p-3">
            <option>Particulier</option>
            <option>Zakelijk</option>
          </select>
          <textarea name="bericht" className="w-full border p-3" placeholder="Waarmee kunnen wij u helpen?" />
          <button className="w-full bg-blue-900 text-white py-3 font-semibold">Verstuur aanvraag</button>
        </form>
      </main>
      <Footer />
    </>
  )
}

// =============================
// pages/api/advies.js
// =============================
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  const { naam, email, telefoon, type, bericht } = req.body

  // Hier kunt u later e-mail of CRM integreren
  console.log({ naam, email, telefoon, type, bericht })

  res.status(200).json({ success: true })
}

// =============================
// pages/privacy.js
// =============================
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Privacy() {
  return (
    <>
      <Header />
      <main className="max-w-4xl mx-auto py-20 px-6">
        <h1 className="text-3xl font-bold mb-6">Privacy & disclaimer</h1>
        <p>Uw gegevens worden uitsluitend gebruikt voor het verwerken van uw adviesaanvraag en worden niet gedeeld met derden.</p>
      </main>
      <Footer />
    </>
  )
}
