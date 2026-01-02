
import React, { useState, useMemo } from 'react';
import SectionTitle from '../components/SectionTitle';
import ComicCard from '../components/ComicCard';
import { ShopItem } from '../types';
import { ShoppingCart, Search, Filter, ArrowUpDown, Star, Zap, Info, Package, TrendingUp } from 'lucide-react';

interface ShopPageProps {
  shopItems: ShopItem[];
  onAddToCart: (item: ShopItem) => void;
  onViewProduct: (item: ShopItem) => void;
  currentLang: 'fr' | 'en' | 'pl';
}

/**
 * E-Shop FIBEG Premium
 * Une expérience d'achat immersive façon catalogue de collectionneur.
 */
const ShopPage: React.FC<ShopPageProps> = ({ shopItems, onAddToCart, onViewProduct, currentLang }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'newest' | 'price-asc' | 'price-desc'>('newest');

  const t: any = {
    fr: {
      search: 'Une pépite ? Cherchez ici...',
      all: 'Tout le Musée',
      bd: 'Bande Dessinée',
      press: 'Dessin de Presse',
      design: 'Graphisme',
      excl: 'Exclu FIBEG',
      sort: 'Trier l\'étalage',
      newest: 'Dernières Arrivées',
      priceAsc: 'Prix (Petit au Grand)',
      priceDesc: 'Prix (Grand au Petit)',
      stockOut: 'HÉLAS ! RUPTURE',
      add: 'ACHETER',
      view: 'VOIR L\'OBJET',
      promo: 'OFFRE LIMITÉE',
      limited: 'SÉRIE RARE',
      empty: 'Zut ! Ce trésor n\'existe pas encore...',
      trust: "Art 100% Officiel / Envoi Sécurisé"
    },
    en: {
      search: 'Looking for a gem? Search here...',
      all: 'All Collections',
      bd: 'Comic Books',
      press: 'Editorial Cartoons',
      design: 'Graphic Design',
      excl: 'FIBEG Exclusive',
      sort: 'Sort the shop',
      newest: 'New Arrivals',
      priceAsc: 'Price (Low to High)',
      priceDesc: 'Price (High to Low)',
      stockOut: 'SOLD OUT!',
      add: 'BUY NOW',
      view: 'VIEW ITEM',
      promo: 'LIMITED OFFER',
      limited: 'RARE EDITION',
      empty: 'Oops! That treasure doesn\'t exist yet...',
      trust: "100% Official Art / Secure Shipping"
    },
    pl: {
      search: 'Dabaade kof...',
      all: 'Kof',
      bd: 'Nate mawningol',
      press: 'Nate Kabaaru',
      design: 'Nate hannde',
      excl: 'Heeri FIBEG',
      sort: 'Suɓaade',
      newest: 'Keesu',
      priceAsc: 'Coggu les',
      priceDesc: 'Coggu dow',
      stockOut: 'GASII !',
      add: 'ƁEYDUDE',
      view: 'NDAARU',
      promo: 'COGGUL LES',
      limited: 'HEERI KOF',
      empty: 'Alaa ko heɓaa hen...',
      trust: "Nate Ginee / Jaawngol Heeri"
    }
  }[currentLang];

  const filteredItems = useMemo(() => {
    let result = [...(shopItems || [])];

    if (activeCategory !== 'All') {
      result = result.filter(item => item.category === activeCategory);
    }

    if (searchTerm) {
      result = result.filter(item => 
        item.name[currentLang].toLowerCase().includes(searchTerm.toLowerCase()) || 
        item.author.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (sortBy === 'price-asc') result.sort((a, b) => (a.price || 0) - (b.price || 0));
    if (sortBy === 'price-desc') result.sort((a, b) => (b.price || 0) - (a.price || 0));
    if (sortBy === 'newest') result.sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime());

    return result;
  }, [shopItems, activeCategory, searchTerm, sortBy, currentLang]);

  return (
    <div className="pt-24 pb-20 bg-amber-50 dark:bg-fibeg-dark min-h-screen px-4 transition-colors">
      <SectionTitle title="La Boutique des Artistes" subtitle={t.trust} color="yellow" />

      {/* SEARCH & FILTERS CONTROLLER */}
      <div className="max-w-7xl mx-auto mb-16 space-y-8">
        <div className="flex flex-col lg:flex-row gap-6 items-center">
          {/* Pro Search Input */}
          <div className="relative w-full lg:w-1/3 group">
            <div className="absolute -inset-1 bg-fibeg-yellow rounded-lg blur opacity-20 group-focus-within:opacity-40 transition" />
            <div className="relative">
               <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-fibeg-red" size={24} />
               <input 
                type="text"
                placeholder={t.search}
                className="w-full pl-14 pr-6 py-5 border-4 border-black font-comic-header text-xl shadow-comic focus:outline-none focus:-translate-y-1 transition-all dark:bg-gray-800 dark:text-white dark:border-white"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Category Chips */}
          <div className="flex flex-wrap justify-center gap-3 flex-grow">
            {['All', 'Bande Dessinée', 'Dessin de Presse', 'Graphisme', 'Exclusivité FIBEG'].map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-3 font-comic-header uppercase text-sm border-4 border-black transition-all shadow-comic hover:-translate-y-1 active:translate-y-0
                  ${activeCategory === cat ? 'bg-fibeg-red text-white' : 'bg-white dark:bg-gray-700 dark:text-white dark:border-white'}`}
              >
                {cat === 'All' ? t.all : cat === 'Bande Dessinée' ? t.bd : cat === 'Dessin de Presse' ? t.press : cat === 'Graphisme' ? t.design : t.excl}
              </button>
            ))}
          </div>

          {/* Sort Menu */}
          <div className="flex items-center gap-3 w-full lg:w-auto bg-black text-white p-3 border-4 border-black shadow-comic rotate-1">
            <ArrowUpDown size={20} className="text-fibeg-yellow" />
            <select 
              className="bg-black text-white font-comic-header uppercase text-sm outline-none cursor-pointer"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
            >
              <option value="newest">{t.newest}</option>
              <option value="price-asc">{t.priceAsc}</option>
              <option value="price-desc">{t.priceDesc}</option>
            </select>
          </div>
        </div>
      </div>

      {/* PRODUCTS GRID */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
        {filteredItems.length > 0 ? filteredItems.map(item => (
          <ComicCard key={item.id} className="flex flex-col h-full group relative bg-white dark:bg-gray-800 border-[6px] border-black dark:border-white transition-all duration-300">
            
            {/* STICKER / BADGE DYNAMICS */}
            <div className="absolute -top-5 -left-5 z-20 pointer-events-none">
              {item.category === 'Exclusivité FIBEG' && (
                <div className="bg-fibeg-yellow border-4 border-black px-4 py-2 font-comic-header text-sm rotate-[-8deg] shadow-comic flex items-center gap-2 animate-wiggle">
                  <Star size={16} fill="currentColor"/> {t.excl}
                </div>
              )}
            </div>
            
            <div className="absolute -top-3 -right-3 z-20 pointer-events-none">
              {item.oldPrice && (
                <div className="bg-green-500 text-white border-4 border-black px-3 py-1 font-comic-header text-sm rotate-[12deg] shadow-comic">
                  {t.promo}
                </div>
              )}
            </div>

            {/* ART IMAGE PANEL */}
            <div 
              className="aspect-[4/5] border-b-4 border-black bg-gray-50 dark:bg-gray-900 relative overflow-hidden cursor-zoom-in"
              onClick={() => onViewProduct(item)}
            >
              <img 
                src={item.imageUrl} 
                className="w-full h-full object-contain p-6 group-hover:scale-110 transition-transform duration-700" 
                alt={item.name[currentLang]} 
              />
              {/* Bottom Fade */}
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              {/* Info Layer */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-white/90 p-2 rounded-full border-2 border-black">
                  <Info size={20} className="text-black" />
                </div>
              </div>
            </div>

            {/* ART INFO BOX */}
            <div className="p-6 flex-grow flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-bold text-fibeg-red uppercase tracking-[0.2em]">{item.category}</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                   <Package size={10}/> Stock: {item.stock}
                </span>
              </div>

              <h3 className="font-comic-header text-3xl uppercase dark:text-white leading-none mb-3 group-hover:text-fibeg-red transition-colors">
                {item.name[currentLang]}
              </h3>
              
              <p className="font-comic-body text-gray-500 dark:text-gray-400 italic mb-6 line-clamp-2 leading-relaxed">
                {item.description[currentLang]}
              </p>

              {/* PRICE AREA */}
              <div className="mt-auto pt-6 border-t-2 border-dashed border-gray-200 dark:border-gray-700">
                <div className="flex items-end justify-between mb-6">
                  <div className="flex flex-col">
                    {item.oldPrice && (
                      <span className="text-sm line-through text-gray-400 font-bold decoration-fibeg-red decoration-2">{(item.oldPrice || 0).toLocaleString()}</span>
                    )}
                    <span className="font-comic-header text-4xl text-black dark:text-white leading-none">{(item.price || 0).toLocaleString()} <span className="text-sm">GNF</span></span>
                  </div>
                  {item.featured && <TrendingUp className="text-green-500" size={24} />}
                </div>

                {/* ACTION BUTTONS */}
                <div className="grid grid-cols-1 gap-3">
                  <button 
                    disabled={item.stock === 0}
                    onClick={() => onAddToCart(item)}
                    className={`group relative py-4 border-4 border-black font-comic-header text-2xl uppercase shadow-comic transition-all flex items-center justify-center gap-3
                      ${item.stock > 0 
                        ? 'bg-fibeg-yellow hover:bg-fibeg-orange hover:-translate-y-1' 
                        : 'bg-gray-300 cursor-not-allowed opacity-50 text-gray-600'
                      }`}
                  >
                    {item.stock > 0 ? (
                      <>
                        <ShoppingCart size={24} className="group-hover:rotate-12 transition-transform" /> 
                        {t.add}
                      </>
                    ) : t.stockOut}
                  </button>
                  <button 
                    onClick={() => onViewProduct(item)}
                    className="py-2 font-comic-header text-sm uppercase dark:text-gray-400 hover:text-fibeg-red transition-colors"
                  >
                    {t.view}
                  </button>
                </div>
              </div>
            </div>
          </ComicCard>
        )) : (
          <div className="col-span-full py-40 text-center bg-white/20 border-8 border-dashed border-black/10">
            <Zap size={120} className="mx-auto text-gray-200 mb-8 animate-pulse" />
            <p className="font-comic-header text-4xl text-gray-400 uppercase tracking-tighter">{t.empty}</p>
          </div>
        )}
      </div>

      {/* TRUST MARKERS FOOTER */}
      <div className="max-w-7xl mx-auto mt-32 grid grid-cols-1 md:grid-cols-3 gap-8">
         {[
           { icon: <Star size={40}/>, title: "Qualité Archivage", desc: "Papier haute densité et encres longue durée." },
           { icon: <Zap size={40}/>, title: "Envoi Express", desc: "Traitement en 24h, livraison sécurisée à Conakry." },
           { icon: <Star size={40}/>, title: "Soutien direct", desc: "80% des revenus reversés aux créateurs locaux." }
         ].map((mark, i) => (
           <div key={i} className="bg-white dark:bg-gray-800 border-4 border-black p-8 shadow-comic text-center rotate-[-1deg] hover:rotate-0 transition-transform">
              <div className="text-fibeg-red flex justify-center mb-4">{mark.icon}</div>
              <h4 className="font-comic-header text-2xl uppercase mb-2 dark:text-white">{mark.title}</h4>
              <p className="font-comic-body text-gray-500 dark:text-gray-400 italic">"{mark.desc}"</p>
           </div>
         ))}
      </div>
    </div>
  );
};

export default ShopPage;
