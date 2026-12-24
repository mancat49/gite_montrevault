import { useState, useEffect } from 'react';

// Image URLs
const IMAGES = {
  hero: 'https://image.qwenlm.ai/generated-images/e07c3710-173c-45f3-98f0-02c9b3371a2c/_result.png',
  salon: 'https://image.qwenlm.ai/generated-images/b87b7a6f-ba19-4957-b111-aea27ac8ddbd/_result.png',
  chambre: 'https://image.qwenlm.ai/generated-images/8156a304-ad45-43c2-8033-711b4b4363cf/_result.png',
  terrasse: 'https://image.qwenlm.ai/generated-images/08272a30-999f-455a-82ee-c13efe26b33c/_result.png',
  salleJeux: 'https://image.qwenlm.ai/generated-images/ab248be9-f9cd-4c35-b2ef-24b249350ead/_result.png',
  cuisine: 'https://image.qwenlm.ai/generated-images/3a97fe9e-a27b-42d6-8baf-6e6b61b3c33f/_result.png',
};

const DRONE_VIEW = {
  medium: new URL('./assets/gite-vue-aerienne-1600.webp', import.meta.url).href,
  large: new URL('./assets/gite-vue-aerienne-2400.webp', import.meta.url).href,
};

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <a href="#" className={`font-serif text-xl md:text-2xl font-bold transition-colors ${scrolled ? 'text-emerald-800' : 'text-white'}`}>
              Le Trait d'Union
            </a>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {['À propos', 'Logement', 'Services', 'Activités', 'Galerie', 'Avis', 'Contact'].map((item) => {
                const slug = item === 'À propos' ? 'a-propos' : item === 'Activités' ? 'activites' : item.toLowerCase().replace(/\s/g, '-').replace('à', 'a').replace('é', 'e');
                return (
                  <a
                    key={item}
                    href={`#${slug}`}
                    className={`text-sm font-medium transition-colors hover:text-emerald-600 ${scrolled ? 'text-gray-700' : 'text-white/90'}`}
                  >
                    {item}
                  </a>
                );
              })}
              <a href="#contact" className="bg-emerald-700 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-emerald-800 transition-colors shadow-lg">
                Réserver
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`md:hidden p-2 rounded-lg ${scrolled ? 'text-gray-700' : 'text-white'}`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-md shadow-lg">
            <div className="px-4 py-4 space-y-3">
              {['À propos', 'Logement', 'Services', 'Activités', 'Galerie', 'Avis', 'Contact'].map((item) => {
                const slug = item === 'À propos' ? 'a-propos' : item === 'Activités' ? 'activites' : item.toLowerCase().replace(/\s/g, '-').replace('à', 'a').replace('é', 'e');
                return (
                  <a
                    key={item}
                    href={`#${slug}`}
                    className="block text-gray-700 font-medium py-2 hover:text-emerald-700"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item}
                  </a>
                );
              })}
              <a href="#contact" className="block bg-emerald-700 text-white px-5 py-3 rounded-full text-center font-medium hover:bg-emerald-800">
                Réserver
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden pt-24 pb-20">
        <div className="absolute inset-0">
          <img
            src={DRONE_VIEW.large}
            srcSet={`${DRONE_VIEW.medium} 1600w, ${DRONE_VIEW.large} 2400w`}
            sizes="(max-aspect-ratio: 16/9) 178vh, 100vw"
            alt="Vue aérienne du gîte en pierre, de sa terrasse et de la campagne environnante"
            fetchPriority="high"
            className="h-full w-full object-cover object-[51%_center]"
          />
          <div className="hero-shade absolute inset-0" aria-hidden="true" />
        </div>
        <p className="relative z-10 mb-8 -rotate-5 rounded-sm border-4 border-red-800 bg-red-50 px-4 py-2 text-lg font-extrabold tracking-tight text-red-900 shadow-xl shadow-black/30 sm:px-5 sm:py-3 sm:text-xl min-[90rem]:absolute min-[90rem]:top-[45%] min-[90rem]:left-[clamp(1.75rem,4vw-1.75rem,7rem)] min-[90rem]:mb-0 min-[90rem]:-rotate-11 min-[90rem]:text-[length:clamp(1.5rem,1.65vw,2.25rem)]">
          Maquette non officielle
        </p>
        <div className="hero-copy relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="mb-6 inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-white/90 text-sm">
            <span className="mr-2">🌿</span>
            <span>Label Accueil Paysan</span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight">
            Gîte Le Trait d'Union
          </h1>
          <p className="text-xl md:text-2xl text-white mb-4 font-semibold">
            Votre cocon au cœur de la nature, dans les Mauges
          </p>
          <p className="text-base sm:text-lg text-white mb-10 max-w-2xl mx-auto font-medium leading-relaxed">
            Gîte pour 12 personnes à Montrevault-sur-Èvre, dans les Mauges (Maine-et-Loire) • 4 chambres • À 30 min du Puy du Fou
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="bg-emerald-700 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-emerald-800 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5">
              Réserver votre séjour
            </a>
            <a href="#logement" className="bg-white/20 backdrop-blur-sm text-white border-2 border-white/40 px-8 py-4 rounded-full text-lg font-medium hover:bg-white/30 transition-all">
              Découvrir le gîte
            </a>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </header>

      {/* About Section */}
      <section id="a-propos" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="text-emerald-700 font-medium text-sm uppercase tracking-wider">Bienvenue</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mt-3 mb-6">
                Un séjour ressourçant en famille ou entre amis
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Le Trait d'Union est un cocon au milieu de la nature, à proximité de la ferme bio. 
                Venez séjourner en famille, ou entre amis, à la campagne au cœur des Mauges !
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Ce sera l'occasion d'un bel intermède dans votre vie ! Notre gîte a été entièrement rénové 
                avec des matériaux naturels pour vous offrir un cadre authentique et respectueux de l'environnement.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center bg-emerald-50 rounded-xl px-4 py-3">
                  <span className="text-2xl mr-3">👥</span>
                  <div>
                    <p className="font-bold text-gray-900">12 pers.</p>
                    <p className="text-sm text-gray-500">Capacité</p>
                  </div>
                </div>
                <div className="flex items-center bg-emerald-50 rounded-xl px-4 py-3">
                  <span className="text-2xl mr-3">🛏️</span>
                  <div>
                    <p className="font-bold text-gray-900">4 chambres</p>
                    <p className="text-sm text-gray-500">Confort</p>
                  </div>
                </div>
                <div className="flex items-center bg-emerald-50 rounded-xl px-4 py-3">
                  <span className="text-2xl mr-3">♿</span>
                  <div>
                    <p className="font-bold text-gray-900">PMR</p>
                    <p className="text-sm text-gray-500">Accessible</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src={IMAGES.salon}
                alt="Intérieur du gîte Le Trait d'Union - Pièce de vie avec matériaux naturels"
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-emerald-700 text-white rounded-2xl p-6 shadow-xl hidden md:block">
                <p className="font-serif text-2xl font-bold">100%</p>
                <p className="text-emerald-100 text-sm">Matériaux naturels</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accommodation Section */}
      <section id="logement" className="py-20 md:py-28 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-emerald-700 font-medium text-sm uppercase tracking-wider">Le gîte</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mt-3 mb-4">
              Un logement tout confort
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Le gîte Le Trait d'Union accueille jusqu'à 12 personnes dans un cadre exceptionnel, 
              rénové avec des matériaux naturels et équipé pour votre confort.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: '🛏️', title: '4 Chambres', desc: 'Chambres spacieuses et confortables pour accueillir 12 personnes' },
              { icon: '🚿', title: '4 Salles de bains', desc: 'Chaque chambre dispose de sa propre salle de bains' },
              { icon: '🚻', title: '5 WC', desc: 'Nombreux WC pour le confort de tous les vacanciers' },
              { icon: '🏠', title: 'Pièce de vie 48m²', desc: 'Grand espace de vie lumineux pour se retrouver ensemble' },
              { icon: '🎮', title: 'Salle de jeux', desc: 'Espace détente avec jeux pour petits et grands' },
              { icon: '🌳', title: 'Terrain clos', desc: 'Terrasse et terrain clos pour la sécurité des enfants' },
              { icon: '☀️', title: 'Panneaux solaires', desc: 'Énergie verte pour un séjour éco-responsable' },
              { icon: '♿', title: 'Accessible PMR', desc: 'Gîte entièrement accessible aux personnes à mobilité réduite' },
              { icon: '🚗', title: 'Parking privé', desc: 'Parking pour 5 véhicules avec borne de recharge électrique' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-stone-100">
                <span className="text-3xl mb-4 block">{item.icon}</span>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-emerald-700 font-medium text-sm uppercase tracking-wider">Nos services</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mt-3 mb-4">
              Tout est pensé pour votre confort
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Des services inclus pour que vous n'ayez qu'à profiter de vos vacances.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '📶', title: 'WiFi gratuit', desc: 'Accessible dans chaque espace du gîte' },
              { icon: '🧹', title: 'Ménage inclus', desc: 'Le ménage est compris dans la prestation' },
              { icon: '🛏️', title: 'Lits faits', desc: 'Les lits sont faits pour votre arrivée' },
              { icon: '🍽️', title: 'Cuisine équipée', desc: 'Tout est à disposition pour cuisiner' },
              { icon: '🛁', title: 'Linge de toilette', desc: 'Draps de douche et de bain fournis' },
              { icon: '🎮', title: 'Salle de jeux', desc: 'Jeux pour petits et grands' },
              { icon: '🌿', title: 'Cadre nature', desc: 'Environnement calme et paisible' },
              { icon: '⚡', title: 'Borne électrique', desc: 'Recharge pour voitures électriques' },
            ].map((item, i) => (
              <div key={i} className="text-center p-6 rounded-2xl bg-gradient-to-b from-emerald-50 to-white border border-emerald-100 hover:shadow-lg transition-all duration-300">
                <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">{item.icon}</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galerie" className="py-20 md:py-28 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-emerald-700 font-medium text-sm uppercase tracking-wider">Galerie</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mt-3 mb-4">
              Découvrez le gîte en images
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 md:row-span-2">
              <img
                src={IMAGES.hero}
                alt="Vue extérieure du gîte Le Trait d'Union à Montrevault-sur-Èvre"
                className="w-full h-full object-cover rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              />
            </div>
            <div>
              <img
                src={IMAGES.chambre}
                alt="Chambre confortable du gîte Le Trait d'Union"
                className="w-full h-48 md:h-full object-cover rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              />
            </div>
            <div>
              <img
                src={IMAGES.terrasse}
                alt="Terrasse et jardin clos du gîte Le Trait d'Union"
                className="w-full h-48 md:h-full object-cover rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              />
            </div>
            <div>
              <img
                src={IMAGES.salleJeux}
                alt="Salle de jeux du gîte pour petits et grands"
                className="w-full h-48 md:h-full object-cover rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              />
            </div>
            <div>
              <img
                src={IMAGES.cuisine}
                alt="Cuisine équipée du gîte Le Trait d'Union"
                className="w-full h-48 md:h-full object-cover rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section id="activites" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-emerald-700 font-medium text-sm uppercase tracking-wider">Aux alentours</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mt-3">
              Activités à proximité
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '🎭', title: 'Le Puy du Fou', distance: '30 min', highlight: true, url: 'https://www.puydufou.com/france/fr' },
              { icon: '🚴', title: 'La Loire à Vélo', distance: '20 min', url: 'https://www.loireavelo.fr/' },
              { icon: '🦘', title: 'Jardin des Kangourous', distance: '40 min', url: 'https://www.lejardindeskangourous.com/' },
              { icon: '🦁', title: 'Bioparc de Doué-la-Fontaine', distance: '60 min', url: 'https://www.bioparc-zoo.fr/' },
              { icon: '🌺', title: 'Jardin Camifolia', distance: '30 min', url: 'https://www.jardin-camifolia.com/' },
              { icon: '🏺', title: 'Maison du Potier', distance: '20 min', url: 'https://www.maisondupotier.net/' },
              { icon: '👞', title: 'Musée de la Chaussure', distance: '15 min', url: 'https://www.museechaussure.fr/' },
              { icon: '🏠', title: 'Habitats troglodytes', distance: '60 min', url: 'https://www.saumur-valdeloire.com/' },
              { icon: '🎵', title: 'Festivals', distance: '30 min', url: 'https://www.hellfest.fr/' },
              { icon: '🏰', title: 'Clisson', distance: '30 min', url: 'https://www.domaine-garenne-lemot.fr/' },
              { icon: '🏛️', title: 'Angers', distance: '60 min', url: 'https://www.chateau-angers.fr/' },
              { icon: '🥾', title: 'Randonnées', distance: 'Sur place', url: 'https://www.anjou-tourisme.com/' },
            ].map((item, i) => (
              <a key={i} href={item.url} target="_blank" rel="noopener noreferrer" className={`block p-6 rounded-2xl border transition-all duration-300 hover:shadow-lg hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700 ${item.highlight ? 'bg-emerald-50 border-emerald-200' : 'bg-white border-stone-200'}`}>
                <div className="flex items-start justify-between mb-3">
                  <span className="text-3xl" aria-hidden="true">{item.icon}</span>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${item.highlight ? 'bg-emerald-700 text-white' : 'bg-stone-100 text-stone-600'}`}>
                    {item.distance}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-bold text-gray-900">{item.title}</h3>
                  <svg className="w-4 h-4 shrink-0 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="avis" className="py-20 md:py-28 bg-emerald-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-emerald-300 font-medium text-sm uppercase tracking-wider">Témoignages</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mt-3 mb-4">
              Ce que disent nos hôtes
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-white/90 text-lg leading-relaxed mb-6 italic">
                Cette famille a apprécié le calme, la propreté du gîte et ses équipements. La proximité de la ferme et les conseils des propriétaires ont contribué au plaisir du séjour.
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center font-bold">
                  F
                </div>
                <div className="ml-3">
                  <p className="font-medium">Une famille</p>
                  <p className="text-sm text-white/60">Avis reformulé</p>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-white/90 text-lg leading-relaxed mb-6 italic">
                Ce groupe d’amis a apprécié l’espace, les équipements et le calme du gîte. L’accueil et les idées de sorties ont marqué leur séjour.
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center font-bold">
                  G
                </div>
                <div className="ml-3">
                  <p className="font-medium">Un groupe d’amis</p>
                  <p className="text-sm text-white/60">Avis reformulé</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location / Map Section */}
      <section className="py-20 md:py-28 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-emerald-700 font-medium text-sm uppercase tracking-wider">Situation</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mt-3 mb-4">
              Comment nous trouver
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Le Trait d'Union est situé à Montrevault-sur-Èvre, dans le département du Maine-et-Loire (49), 
              au cœur des Mauges en Pays de la Loire.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🚗</span>
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">En voiture</h3>
              <p className="text-gray-600">À 30 min d'Angers, 45 min de Nantes, 1h de Rennes</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🚂</span>
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">En train</h3>
              <p className="text-gray-600">Gare la plus proche : Angers Saint-Laud (45 min)</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📍</span>
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">Adresse</h3>
              <p className="text-gray-600">Le Trait d'Union<br />49110 Montrevault-sur-Èvre</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <span className="text-emerald-700 font-medium text-sm uppercase tracking-wider">Contact</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mt-3 mb-6">
                Réservez votre séjour
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Contactez-nous pour vérifier les disponibilités et réserver votre séjour au Gîte Le Trait d'Union. 
                Nous serons ravis de vous accueillir !
              </p>

              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mr-4">
                    <span className="text-xl">📞</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Téléphone</p>
                    <p className="font-medium text-gray-900">02 41 XX XX XX</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mr-4">
                    <span className="text-xl">✉️</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="font-medium text-gray-900">contact@giteletraitdunion.fr</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mr-4">
                    <span className="text-xl">📍</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Adresse</p>
                    <p className="font-medium text-gray-900">Le Trait d'Union, 49110 Montrevault-sur-Èvre</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
                <div className="flex items-center mb-2">
                  <span className="text-2xl mr-3">🌾</span>
                  <p className="font-bold text-emerald-800">Label Accueil Paysan</p>
                </div>
                <p className="text-emerald-700 text-sm">
                  Nous sommes fiers d'être labellisés Accueil Paysan, garantissant un accueil chaleureux 
                  et authentique à la campagne.
                </p>
              </div>
            </div>

            <div>
              <form className="bg-stone-50 rounded-2xl p-8 shadow-sm border border-stone-100">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Demande de disponibilité</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Prénom</label>
                      <input type="text" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition" placeholder="Votre prénom" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
                      <input type="text" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition" placeholder="Votre nom" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input type="email" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition" placeholder="votre@email.fr" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                    <input type="tel" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition" placeholder="06 XX XX XX XX" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Date d'arrivée</label>
                      <input type="date" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Date de départ</label>
                      <input type="date" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nombre de personnes</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition">
                      <option>1-2 personnes</option>
                      <option>3-4 personnes</option>
                      <option>5-6 personnes</option>
                      <option>7-8 personnes</option>
                      <option>9-10 personnes</option>
                      <option>11-12 personnes</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                    <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition resize-none" placeholder="Votre message ou demande particulière..."></textarea>
                  </div>
                  <button type="submit" className="w-full bg-emerald-700 text-white py-4 rounded-xl font-medium text-lg hover:bg-emerald-800 transition-colors shadow-lg hover:shadow-xl">
                    Envoyer ma demande
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <h3 className="font-serif text-2xl font-bold text-white mb-4">Gîte Le Trait d'Union</h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                Gîte de charme au cœur des Mauges, à Montrevault-sur-Èvre (49). 
                Un cocon de nature pour vos vacances en famille ou entre amis, 
                labellisé Accueil Paysan.
              </p>
              <div className="flex items-center space-x-2">
                <span className="text-emerald-400">🌾</span>
                <span className="text-sm text-gray-400">Label Accueil Paysan</span>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Navigation</h4>
              <ul className="space-y-2">
                {['À propos', 'Logement', 'Services', 'Activités', 'Galerie', 'Contact'].map((item) => {
                  const slug = item === 'À propos' ? 'a-propos' : item === 'Activités' ? 'activites' : item.toLowerCase().replace(/\s/g, '-').replace('à', 'a').replace('é', 'e');
                  return (
                    <li key={item}>
                      <a href={`#${slug}`} className="text-gray-400 hover:text-emerald-400 transition-colors">
                        {item}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Informations</h4>
              <ul className="space-y-2 text-gray-400">
                <li>📍 Montrevault-sur-Èvre (49)</li>
                <li>👥 Jusqu'à 12 personnes</li>
                <li>🛏️ 4 chambres</li>
                <li>♿ Accessible PMR</li>
                <li>🎭 30 min du Puy du Fou</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Gîte Le Trait d'Union. Tous droits réservés.
            </p>
            <p className="text-gray-500 text-sm mt-2 md:mt-0">
              Location vacances à Montrevault-sur-Èvre, Maine-et-Loire (49)
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
