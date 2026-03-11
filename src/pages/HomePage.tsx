import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  Star,
  Minus,
  Plus,
  Send,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const categories = [
  { title: 'Espresso Maschinen', subtitle: 'Entdecke leistungsstarke High-Perfomance Maschinen', img: '/images/hero-bg.jpg', path: '/maschinen' },
  { title: 'Zubehör & Accessoires', subtitle: 'Perfektioniere jede Tasse', img: '/images/hands-coffee.jpg', path: '/shop' },
  { title: 'Unsere Kaffee-Hausmarke', subtitle: 'Genieße eine einzigartige Mischung', img: '/images/noir-velvet.jpg', path: '/shop' },
  { title: 'Kurse & Workshops', subtitle: 'Meistere die Kunst der Kaffeezubereitung', img: '/images/barista-concept.jpg', path: '/kurse' },
  { title: 'Geschenkideen', subtitle: 'Finde das perfekte Präsent', img: '/images/store-interior-1.jpeg', path: '/shop' },
  { title: 'Geschenkkarten', subtitle: 'Mach jemandem eine besondere Freude', img: '/images/store-interior-2.jpeg', path: '/shop' },
];

interface Product {
  name: string;
  img: string;
  price?: string;
  action: 'weiterlesen' | 'cart' | 'optionen';
}

const bestsellers: Product[] = [
  { name: 'ECM Synchronika II & Mahlkönig E65S GbW Bundle', img: '/images/ecm-bundle.png', action: 'weiterlesen' },
  { name: 'ECM IMS Duschsieb', img: '/images/ecm-ims.jpg', price: '24,90\u00a0\u20ac', action: 'cart' },
  { name: 'Nivona NICR 799', img: '/images/nivona-799.png', price: '899,00\u00a0\u20ac', action: 'cart' },
  { name: 'Necta Barista 600 Opera', img: '/images/necta-opera.jpg', action: 'weiterlesen' },
  { name: 'Necta KOMETA', img: '/images/necta-kometa.jpg', action: 'weiterlesen' },
  { name: 'Moccamaster KBG Select', img: '/images/moccamaster.jpg', action: 'optionen' },
];

const mignonImages = [
  '/images/mignon-front.png',
  '/images/mignon-top.png',
  '/images/mignon-singledose.jpg',
  '/images/mignon-burrs.jpg',
  '/images/mignon-usps.jpg',
];

const noirImages = ['/images/noir-velvet.jpg', '/images/noir-delight.jpg'];

const whyUsCards = [
  { icon: '/images/icon-coffee.png', title: 'Produkte in Premium-Qualität', desc: 'Wir bieten ausschließlich erstklassige Produkte, die unseren hohen Qualitätsstandards entsprechen.' },
  { icon: '/images/icon-latte.png', title: 'Mit Expertise ausgewählter Kaffee und Maschinen', desc: 'Unsere Experten wählen jedes Produkt sorgfältig aus, um dir das Beste zu bieten.' },
  { icon: '/images/icon-coffee-bean.png', title: 'Von Baristas und Kaffeeliebhabern empfohlen', desc: 'Professionelle Baristas und leidenschaftliche Kaffeeliebhaber vertrauen auf uns.' },
  { icon: '/images/icon-cup.png', title: 'Umfassendes Barista-Training', desc: 'Lerne die Kunst der Kaffeezubereitung in unseren praxisnahen Workshops und Kursen.' },
  { icon: '/images/icon-coffee-bag.png', title: 'Schneller und zuverlässiger Versand', desc: 'Deine Bestellung wird schnell und sicher verpackt direkt zu dir nach Hause geliefert.' },
];

const reviews = [
  { name: 'David Neblik', date: 'vor 2 Monaten', text: 'Perfect service, quick repairs and a great team. Thanks so much!' },
  { name: 'Friedhelm Steimann', date: 'vor 3 Monaten', text: 'Toller Laden mit einer riesigen Auswahl an Kaffeemaschinen und Zubehör. Sehr kompetente Beratung!' },
  { name: 'Lukas Brueggemann', date: 'vor 1 Monat', text: 'Great advice and best coffee in Soest :)' },
];

const courseSlots = [
  { date: 'Montag 23.02.2026', time: '17:00 Uhr \u2013 20:00 Uhr', spots: 0 },
  { date: 'Dienstag 24.02.2026', time: '17:00 Uhr \u2013 20:00 Uhr', spots: 0 },
  { date: 'Montag 02.03.2026', time: '17:00 Uhr \u2013 20:00 Uhr', spots: 6 },
  { date: 'Dienstag 03.03.2026', time: '17:00 Uhr \u2013 20:00 Uhr', spots: 2 },
];

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function Stars({ count = 5, size = 18, color = '#F59E0B' }: { count?: number; size?: number; color?: string }) {
  return (
    <span className="inline-flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={size} fill={color} color={color} />
      ))}
    </span>
  );
}

function QuantityInput() {
  const [qty, setQty] = useState(1);
  return (
    <div className="inline-flex items-center border border-gray-300 rounded overflow-hidden">
      <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-2 py-1 text-gray-500 hover:bg-gray-100"><Minus size={14} /></button>
      <span className="px-3 py-1 text-sm min-w-[32px] text-center">{qty}</span>
      <button onClick={() => setQty((q) => q + 1)} className="px-2 py-1 text-gray-500 hover:bg-gray-100"><Plus size={14} /></button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function HomePage() {
  const [mignonIdx, setMignonIdx] = useState(0);
  const [noirIdx, setNoirIdx] = useState(0);
  const [bsOffset, setBsOffset] = useState(0);
  const [reviewOffset, setReviewOffset] = useState(0);

  const visibleBestsellers = 4;
  const maxBsOffset = Math.max(0, bestsellers.length - visibleBestsellers);

  return (
    <div className="w-full pb-0">

      {/* ============================================================ */}
      {/* SECTION 1 : Hero                                             */}
      {/* ============================================================ */}
      <section className="relative min-h-[400px] md:min-h-[650px] flex items-end pb-12 md:pb-20 justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/images/hero-bg.jpg"
            className="w-full h-full object-cover brightness-[0.3]"
          >
            <source src="/images/hero-video.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-[28px] md:text-[42px] lg:text-[52px] font-bold text-white mb-5 leading-tight">
            Entdecke die Welt des Kaffees & unsere Premium-Maschinen
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-gray-300 mb-8 md:mb-10 font-light">
            Alles was du für einen perfekten Espresso benötigst, findest du
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center px-8 md:px-10 py-3 bg-white text-[#211815] font-bold text-[15px] md:text-[17px] rounded-full hover:bg-[#80c2af] hover:text-white transition-all shadow-xl tracking-wide"
          >
            HIER
            <ArrowRight size={20} strokeWidth={2.5} className="ml-2" />
          </Link>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 2 : Intro / Barista World                            */}
      {/* ============================================================ */}
      <section className="py-14 md:py-24 bg-[#F2F4F3]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-10 md:gap-14">
          {/* Image */}
          <div className="w-full md:w-1/2 rounded-[25px] overflow-hidden shadow-2xl h-[300px] md:h-[540px]">
            <img
              src="/images/hands-coffee.jpg"
              alt="Barista"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Text */}
          <div className="w-full md:w-1/2 space-y-5 md:space-y-7 md:pr-8">
            <h2 className="text-[32px] md:text-[44px] font-bold leading-tight tracking-wide">
              <span className="text-[#80c2af]">Tauche ein in die</span>
              <br />
              <span className="text-[#211815]">
                Welt der Baristi
                <span className="font-light animate-pulse opacity-50">|</span>
              </span>
            </h2>
            <p className="text-[#211815] text-base md:text-lg leading-relaxed">
              Betrete die vielfältige Welt des Espresso Clubs im Herzen Südwestfalens. Wir bieten dir hochwertige
              Siebträger-Bundles, qualitative Espressomaschinen für Puristen, sowie edle Accessoires rund um die
              Kaffeekultur. Finde deine eigene Espresso- oder Kaffeebohne genau nach deinem Geschmack, ob
              schokoladig, nussig oder fruchtig.
            </p>
            <p className="text-[#211815] text-base md:text-lg font-bold">DU entscheidest!</p>
            <div className="pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center px-8 py-3 bg-[#80c2af] text-white font-bold text-base md:text-lg rounded-full shadow hover:bg-[#211815] transition-colors"
              >
                Produkte entdecken
                <ArrowRight size={20} strokeWidth={3} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 3 : Featured Product (Dark Brown)                    */}
      {/* ============================================================ */}
      <section className="bg-[#2B201F] py-14 md:py-24 text-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-10 md:gap-14">
          {/* Left text */}
          <div className="w-full md:w-5/12 space-y-5 md:space-y-6">
            <h2 className="text-[34px] md:text-[50px] font-bold leading-tight tracking-wide">
              Eureka Mignon Specialità Smart
            </h2>
            <p className="text-[#E0E0E0] text-base md:text-lg leading-relaxed">
              Innovation im Hause EUREKA – sofort verfügbar und versandbereit.
            </p>
            <p className="text-[#E0E0E0] text-base md:text-lg leading-relaxed">
              Wer zuerst kommt, ma(h)lt zuerst. Sammeln Sie sich noch heute Ihre Mühle direkt vor Ort ein.
            </p>
            <p className="text-[#E0E0E0] text-base md:text-lg leading-relaxed">
              Die Eureka Mignon Specialità Smart bringt Ihr Kaffee-Erlebnis mit dem{' '}
              <b className="text-white">Burrs Distance Detection System</b> auf ein neues Niveau.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Link
                to="/shop"
                className="px-10 py-3 bg-[#4D3A37] font-semibold rounded text-center hover:bg-[#80c2af] transition-colors"
              >
                Produkt ansehen
              </Link>
              <button className="px-10 py-3 bg-[#F4F4F4] text-[#2B201F] font-semibold rounded text-center hover:bg-[#80c2af] hover:text-white transition-colors">
                Jetzt kaufen
              </button>
            </div>
          </div>

          {/* Right carousel */}
          <div className="w-full md:w-7/12 relative">
            <div className="bg-white rounded-3xl overflow-hidden shadow-2xl p-4 md:p-6 flex items-center justify-center h-[300px] md:h-[520px]">
              <img
                src={mignonImages[mignonIdx]}
                alt="Eureka Mignon Specialita"
                className="max-h-full max-w-full object-contain"
              />
            </div>
            {/* Arrows */}
            <button
              onClick={() => setMignonIdx((i) => (i - 1 + mignonImages.length) % mignonImages.length)}
              className="absolute top-1/2 left-2 -translate-y-1/2 bg-white/80 hover:bg-white text-[#2B201F] p-2 rounded-full shadow z-10"
            >
              <ChevronLeft size={28} />
            </button>
            <button
              onClick={() => setMignonIdx((i) => (i + 1) % mignonImages.length)}
              className="absolute top-1/2 right-2 -translate-y-1/2 bg-white/80 hover:bg-white text-[#2B201F] p-2 rounded-full shadow z-10"
            >
              <ChevronRight size={28} />
            </button>
            {/* Dots */}
            <div className="flex justify-center gap-2 mt-5">
              {mignonImages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setMignonIdx(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${i === mignonIdx ? 'bg-[#211815]' : 'bg-gray-400'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 4 : Categories Grid                                  */}
      {/* ============================================================ */}
      <section className="py-14 md:py-24 bg-[#F2F4F3] px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
          <h2 className="text-[36px] md:text-[48px] font-bold text-[#211815] mb-4 tracking-wide">Kategorien</h2>
          <p className="text-base md:text-xl text-[#211815] leading-relaxed">
            Für Espresso, stark und pur,
            <br />
            Zubehör verleiht dem Genuss die Spur
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat) => (
            <Link
              key={cat.title}
              to={cat.path}
              className="relative aspect-square overflow-hidden group shadow-md hover:shadow-xl transition-shadow"
            >
              <div className="absolute inset-0 bg-[#211815]">
                <img
                  src={cat.img}
                  alt={cat.title}
                  className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="relative z-10 flex flex-col justify-center items-center h-full p-6 md:p-8 text-center text-white">
                <h3 className="text-[24px] md:text-[32px] font-bold mb-3 tracking-wide">{cat.title}</h3>
                <p className="text-sm font-medium tracking-wide">{cat.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 5 : Bestseller Carousel                              */}
      {/* ============================================================ */}
      <section className="py-14 md:py-20 bg-[#F2F4F3] px-6">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-[36px] md:text-[48px] font-bold text-[#211815] mb-3 tracking-wide">Bestseller</h2>
          <p className="text-base md:text-xl text-[#211815]">Beliebt bei unseren Kunden</p>
        </div>

        <div className="max-w-7xl mx-auto relative">
          {/* Left arrow */}
          <button
            onClick={() => setBsOffset((o) => Math.max(0, o - 1))}
            className="absolute -left-5 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md hover:shadow-lg p-2 rounded-full text-[#211815]"
          >
            <ChevronLeft size={26} />
          </button>
          {/* Right arrow */}
          <button
            onClick={() => setBsOffset((o) => Math.min(maxBsOffset, o + 1))}
            className="absolute -right-5 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md hover:shadow-lg p-2 rounded-full text-[#211815]"
          >
            <ChevronRight size={26} />
          </button>

          <div className="overflow-hidden">
            <div
              className="flex gap-4 md:gap-5 transition-transform duration-500"
              style={{ transform: `translateX(-${bsOffset * (100 / visibleBestsellers)}%)` }}
            >
              {bestsellers.map((p) => (
                <div
                  key={p.name}
                  className="min-w-[calc(50%-8px)] sm:min-w-[calc(50%-10px)] md:min-w-[calc(25%-15px)] bg-white rounded-xl shadow p-5 flex flex-col items-center text-center"
                >
                  <div className="h-40 md:h-52 w-full flex items-center justify-center mb-4">
                    <img src={p.img} alt={p.name} className="max-h-full max-w-full object-contain" />
                  </div>
                  <h4 className="text-sm md:text-base font-semibold text-[#211815] mb-2 min-h-[40px] md:min-h-[48px] leading-snug">{p.name}</h4>
                  {p.price && <p className="text-[#80c2af] font-bold text-base md:text-lg mb-3">{p.price}</p>}

                  {p.action === 'cart' && (
                    <div className="flex flex-col items-center gap-3 mt-auto">
                      <QuantityInput />
                      <button className="w-full border-2 border-[#80c2af] text-[#80c2af] rounded-full py-2 px-4 md:px-6 text-xs md:text-sm font-semibold hover:bg-[#80c2af] hover:text-white transition-colors">
                        In den Warenkorb
                      </button>
                    </div>
                  )}
                  {p.action === 'weiterlesen' && (
                    <Link
                      to="/shop"
                      className="mt-auto border-2 border-[#80c2af] text-[#80c2af] rounded-full py-2 px-6 md:px-8 text-xs md:text-sm font-semibold hover:bg-[#80c2af] hover:text-white transition-colors"
                    >
                      Weiterlesen
                    </Link>
                  )}
                  {p.action === 'optionen' && (
                    <Link
                      to="/shop"
                      className="mt-auto border-2 border-[#80c2af] text-[#80c2af] rounded-full py-2 px-6 md:px-8 text-xs md:text-sm font-semibold hover:bg-[#80c2af] hover:text-white transition-colors"
                    >
                      Optionen wählen
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 6 : Spotlight - Noir Kaffeemarke                     */}
      {/* ============================================================ */}
      <section className="relative py-14 md:py-24 px-6 overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover brightness-[0.25]"
          >
            <source src="/images/coffee-cup-video.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-[28px] md:text-[42px] lg:text-[48px] font-bold text-white italic mb-4 md:mb-6 text-center">
            Im Rampenlicht: Unsere Eigene Kaffeemarke
          </h2>
          <p className="text-gray-400 text-base md:text-lg text-center max-w-3xl mx-auto mb-10 md:mb-16 leading-relaxed">
            Erlebe den unvergleichlichen Geschmack unserer hauseigenen Premium-Noir-Kaffees.
            Jede Bohne wird sorgfältig ausgewählt und geröstet, um dir ein einzigartiges
            Geschmackserlebnis zu bieten.
          </p>

          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-14">
            {/* Left - image carousel */}
            <div className="w-full md:w-1/2 relative">
              <div className="rounded-2xl overflow-hidden h-[320px] md:h-[480px] shadow-2xl">
                <img
                  src={noirImages[noirIdx]}
                  alt="Noir Coffee"
                  className="w-full h-full object-cover"
                />
              </div>
              <button
                onClick={() => setNoirIdx((i) => (i - 1 + noirImages.length) % noirImages.length)}
                className="absolute top-1/2 left-3 -translate-y-1/2 bg-white/80 hover:bg-white text-black p-2 rounded-full shadow"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={() => setNoirIdx((i) => (i + 1) % noirImages.length)}
                className="absolute top-1/2 right-3 -translate-y-1/2 bg-white/80 hover:bg-white text-black p-2 rounded-full shadow"
              >
                <ChevronRight size={24} />
              </button>
              <div className="flex justify-center gap-2 mt-4">
                {noirImages.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setNoirIdx(i)}
                    className={`w-2.5 h-2.5 rounded-full ${i === noirIdx ? 'bg-white' : 'bg-gray-600'}`}
                  />
                ))}
              </div>
            </div>

            {/* Right - product card */}
            <div className="w-full md:w-1/2 flex justify-center">
              <div className="bg-white rounded-2xl p-6 md:p-8 max-w-sm w-full shadow-xl text-center">
                <div className="h-44 md:h-56 flex items-center justify-center mb-6">
                  <img src="/images/noir-delight.jpg" alt="Noir Delight" className="max-h-full max-w-full object-contain rounded-lg" />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-[#211815] mb-2">Noir Delight Coffee Beans</h3>
                <p className="text-gray-500 text-sm mb-4">Premium Coffee Beans</p>
                <p className="text-[#80c2af] font-bold text-xl md:text-2xl mb-6">21,50 € – 32,99 €</p>
                <button className="w-full bg-[#80c2af] text-white font-bold py-3 rounded-full hover:bg-[#6aaa96] transition-colors text-base md:text-lg">
                  Add To Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 7 : Warum Uns Wahlen                                 */}
      {/* ============================================================ */}
      <section className="py-14 md:py-24 bg-white px-6">
        <h2 className="text-[32px] md:text-[48px] font-bold italic text-[#80c2af] text-center mb-14 tracking-wide">
          Warum Uns Wählen?
        </h2>

        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5">
          {whyUsCards.map((card) => (
            <div
              key={card.title}
              className="bg-[#A69080] rounded-xl p-4 md:p-6 text-white text-center flex flex-col items-center"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 mb-4 md:mb-5 flex items-center justify-center">
                <img src={card.icon} alt="" className="max-w-full max-h-full object-contain" />
              </div>
              <h3 className="font-bold text-sm md:text-base mb-2 md:mb-3 leading-snug">{card.title}</h3>
              <p className="text-xs md:text-sm leading-relaxed opacity-90">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 8 : Barista Kurs Gutschein                           */}
      {/* ============================================================ */}
      <section className="py-14 md:py-20 px-6 bg-[#e8f5ef]">
        <div className="max-w-7xl mx-auto bg-[#80c2af] rounded-3xl p-6 md:p-10 lg:p-16">
          <h2 className="text-[28px] md:text-[40px] font-bold text-[#211815] mb-8 md:mb-10 text-center">Barista Kurs Gutschein</h2>

          <div className="flex flex-col md:flex-row gap-8 md:gap-12">
            {/* Left - schedule */}
            <div className="w-full md:w-1/2 space-y-3 md:space-y-4">
              {courseSlots.map((slot, i) => (
                <div
                  key={i}
                  className={`bg-white/90 rounded-xl p-4 md:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 ${slot.spots === 0 ? 'opacity-60' : ''}`}
                >
                  <div>
                    <p className="font-bold text-[#211815] text-sm md:text-base">{slot.date}</p>
                    <p className="text-xs md:text-sm text-gray-600">{slot.time}</p>
                  </div>
                  <span
                    className={`text-xs md:text-sm font-semibold px-3 md:px-4 py-1 rounded-full ${
                      slot.spots === 0
                        ? 'bg-red-100 text-red-600'
                        : 'bg-green-100 text-green-700'
                    }`}
                  >
                    {slot.spots === 0 ? 'Ausgebucht' : `${slot.spots} Plätze frei`}
                  </span>
                </div>
              ))}
            </div>

            {/* Right - voucher */}
            <div className="w-full md:w-1/2 flex flex-col items-center justify-center">
              <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 w-full max-w-sm text-center">
                <img src="/images/icon-cup.png" alt="Barista Kurs" className="w-14 h-14 md:w-16 md:h-16 mx-auto mb-4 object-contain" />
                <h3 className="text-xl md:text-2xl font-bold text-[#211815] mb-2">Gutschein</h3>
                <p className="text-gray-600 mb-4 md:mb-6">Barista Kurs für 1 Person</p>
                <p className="text-2xl md:text-3xl font-bold text-[#80c2af] mb-4 md:mb-6">89,00 €</p>
                <button className="w-full bg-[#211815] text-white font-bold py-3 rounded-full hover:bg-[#3a2e2c] transition-colors text-base md:text-lg">
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 9 : Google Reviews                                   */}
      {/* ============================================================ */}
      <section className="py-14 md:py-20 bg-[#666] px-6">
        <h2 className="text-[28px] md:text-[40px] font-bold text-white text-center mb-10 md:mb-14">Was unsere Kunden berichten</h2>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8 md:gap-10 items-start relative">
          {/* Left - summary */}
          <div className="md:w-1/4 text-center md:text-left text-white shrink-0">
            <p className="text-5xl md:text-6xl font-bold mb-2">4.8</p>
            <Stars count={5} size={22} color="#F59E0B" />
            <p className="text-sm mt-2 opacity-80">Basierend auf 31 Bewertungen</p>
            <p className="text-xs mt-4 opacity-60">powered by <b>Google</b></p>
            <button className="mt-6 bg-white text-[#211815] font-semibold rounded-full px-6 py-2 text-sm hover:bg-[#80c2af] hover:text-white transition-colors">
              Bewerte uns auf G
            </button>
          </div>

          {/* Right - review cards */}
          <div className="w-full md:w-3/4 relative">
            <button
              onClick={() => setReviewOffset((o) => Math.max(0, o - 1))}
              className="absolute -left-5 top-1/2 -translate-y-1/2 z-10 bg-white shadow p-2 rounded-full text-[#211815]"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={() => setReviewOffset((o) => Math.min(Math.max(0, reviews.length - 1), o + 1))}
              className="absolute -right-5 top-1/2 -translate-y-1/2 z-10 bg-white shadow p-2 rounded-full text-[#211815]"
            >
              <ChevronRight size={22} />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {reviews.slice(reviewOffset, reviewOffset + 3).map((r, idx) => (
                <div key={r.name} className={`bg-white rounded-xl p-5 md:p-6 shadow ${idx > 0 ? 'hidden sm:block' : ''}`}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-sm">
                      {r.name[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-blue-600 text-sm">{r.name}</p>
                      <p className="text-xs text-gray-400">{r.date}</p>
                    </div>
                  </div>
                  <Stars count={5} size={14} />
                  <p className="text-sm text-gray-700 mt-3 leading-relaxed">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 10 : Contact Form                                    */}
      {/* ============================================================ */}
      <section className="py-14 md:py-20 bg-[#80c2af] px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-10 md:gap-14 items-center">
          {/* Left text */}
          <div className="w-full md:w-1/2 text-white">
            <h2 className="text-[28px] md:text-[40px] font-bold mb-4 md:mb-6 leading-tight">Nehmen Sie Kontakt mit uns auf</h2>
            <p className="text-base md:text-lg leading-relaxed opacity-90">
              Haben Sie Fragen zu unseren Produkten, Kursen oder Dienstleistungen? Wir freuen uns darauf, von Ihnen zu
              hören. Füllen Sie einfach das Kontaktformular aus und wir melden uns so schnell wie möglich bei Ihnen.
            </p>
          </div>

          {/* Right form */}
          <div className="md:w-1/2 w-full">
            <form
              className="bg-white rounded-2xl p-8 shadow-xl space-y-5"
              onSubmit={(e) => e.preventDefault()}
            >
              <div>
                <label className="block text-sm font-semibold text-[#211815] mb-1">Name</label>
                <input
                  type="text"
                  placeholder="Ihr Name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#80c2af]"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#211815] mb-1">E-Mail</label>
                <input
                  type="email"
                  placeholder="Ihre E-Mail-Adresse"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#80c2af]"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#211815] mb-1">Nachricht</label>
                <textarea
                  rows={5}
                  placeholder="Ihre Nachricht..."
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#80c2af] resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#80c2af] text-white font-bold py-3 rounded-full hover:bg-[#6aaa96] transition-colors flex items-center justify-center gap-2 text-lg"
              >
                Senden
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 11 : Newsletter                                      */}
      {/* ============================================================ */}
      <section className="py-14 md:py-20 bg-[#80c2af] border-t border-white/20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-14">
          {/* Left text */}
          <div className="w-full md:w-1/2 text-white">
            <h2 className="text-[28px] md:text-[38px] font-bold mb-4 leading-tight">Bleiben Sie immer auf dem neuesten Stand</h2>
            <p className="text-base md:text-lg opacity-90 leading-relaxed">
              Abonnieren Sie unseren Newsletter und erhalten Sie exklusive Angebote, Neuigkeiten und Tipps rund um die
              Welt des Kaffees direkt in Ihr Postfach.
            </p>
          </div>

          {/* Right form */}
          <div className="md:w-1/2 w-full">
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <input
                type="text"
                placeholder="Ihr Name"
                className="w-full bg-white rounded-full px-6 py-3.5 text-sm text-[#211815] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <input
                type="email"
                placeholder="Ihre E-Mail-Adresse"
                className="w-full bg-white rounded-full px-6 py-3.5 text-sm text-[#211815] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button
                type="submit"
                className="w-full bg-[#211815] text-white font-bold py-3.5 rounded-full hover:bg-[#3a2e2c] transition-colors flex items-center justify-center gap-2 text-lg"
              >
                Jetzt abonnieren
                <ArrowRight size={20} />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
