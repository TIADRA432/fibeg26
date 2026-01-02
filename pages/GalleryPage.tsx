
import React, { useState, useMemo } from 'react';
import SectionTitle from '../components/SectionTitle';
import { GalleryItem, GalleryCategory } from '../types';
import { 
  Search, Maximize2, X, User, Calendar, Tag, 
  Layers, Filter, Info, Image as ImageIcon,
  Camera, Palette, Award, BookOpen, ExternalLink,
  History, ZoomIn, Share2
} from 'lucide-react';
import ComicCard from '../components/ComicCard';

interface GalleryPageProps {
  gallery: GalleryItem[];
  categories: GalleryCategory[];
  currentLang: 'fr' | 'en' | 'pl';
}

const GalleryPage: React.FC<GalleryPageProps> = ({ gallery, categories, currentLang }) => {
  const [activeCategoryId, setActiveCategoryId] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const t: any = {
    fr: {
      introTitle: "Exposition Permanente",
      introBody: "Bienvenue dans l'espace muséal du FIBEG. Cette galerie célèbre l'excellence graphique guinéenne et africaine, des pionniers du dessin de presse aux nouveaux visages du webtoon.",
      searchPlaceholder: "Chercher une œuvre, un artiste...",
      allCollections: "Toutes les Collections",
      artworkDetails: "Fiche d'œuvre",
      author: "Artiste / Auteur",
      year: "Période",
      collection: "Collection",
      context: "Contexte de création",
      tags: "Thématiques",
      close: "Sortir de la galerie",
      empty: "Aucune œuvre trouvée dans cette section.",
      filter: "Filtrer l'exposition"
    },
    en: {
      introTitle: "Permanent Exhibition",
      introBody: "Welcome to FIBEG's museum space. This gallery celebrates Guinean and African graphic excellence, from editorial cartooning pioneers to the new faces of webtoons.",
      searchPlaceholder: "Search for artwork, artist...",
      allCollections: "All Collections",
      artworkDetails: "Artwork Record",
      author: "Artist / Author",
      year: "Period",
      collection: "Collection",
      context: "Creation Context",
      tags: "Themes",
      close: "Exit Gallery",
      empty: "No artwork found in this section.",
      filter: "Filter Exhibition"
    },
    pl: {
      introTitle: "Yeeyirde Nate",
      introBody: "Bismilla e nder musé FIBEG. Ndee yeeyirde ko mawningol naalankaaku Ginee e Afrik, gila e nate kabaaru haa e nate hannde.",
      searchPlaceholder: "Dabaade naalanko walla nate...",
      allCollections: "Pecce Kof",
      artworkDetails: "Sifaa Nate",
      author: "Naalanko",
      year: "Hitaande",
      collection: "Fedde",
      context: "Sabaabu",
      tags: "Golle",
      close: "Maɓɓude",
      empty: "Alaa nate heɓaa hen.",
      filter: "Suɓaade"
    }
  }[currentLang];

  const filteredGallery = useMemo(() => {
    return gallery.filter(item => {
      const matchesCategory = activeCategoryId === 'all' || item.categoryId === activeCategoryId;
      const matchesSearch = item.title[currentLang].toLowerCase().includes(searchTerm.toLowerCase()) ||
                            item.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [gallery, activeCategoryId, searchTerm, currentLang]);

  const activeCategory = categories.find(c => c.id === activeCategoryId);

  return (
    <div className="pt-24 pb-20 bg-stone-100 dark:bg-fibeg-dark min-h-screen transition-colors">
      <SectionTitle title="Musée Numérique" subtitle="Le Panthéon des Bulles" color="orange" />

      {/* Curator's Introduction */}
      <section className="max-w-6xl mx-auto mb-16 px-4">
        <div className="bg-white dark:bg-gray-800 border-8 border-black p-8 md:p-12 shadow-comic relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-fibeg-yellow opacity-10 -mr-12 -mt-12 rounded-full group-hover:scale-150 transition-transform duration-1000" />
          <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
            <div className="w-24 h-24 bg-fibeg-red border-4 border-black rounded-full flex items-center justify-center shrink-0 shadow-comic rotate-[-6deg]">
               <BookOpen size={48} className="text-white" />
            </div>
            <div>
              <h3 className="font-comic-header text-3xl uppercase mb-4 dark:text-white border-b-4 border-fibeg-red inline-block">{t.introTitle}</h3>
              <p className="font-comic-body text-xl md:text-2xl text-gray-700 dark:text-gray-300 leading-relaxed italic">
                "{t.introBody}"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Museum Navigation & Search Bar */}
      <div className="max-w-7xl mx-auto px-4 mb-16">
        <div className="bg-black text-white p-2 border-4 border-black shadow-comic flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-grow lg:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
            <input 
              type="text" 
              placeholder={t.searchPlaceholder}
              className="w-full pl-12 pr-4 py-3 bg-white text-black font-comic-body text-lg border-2 border-transparent focus:border-fibeg-yellow outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Category Tabs */}
          <div className="flex-grow flex flex-wrap gap-2 items-center justify-center lg:justify-end overflow-x-auto pb-2 lg:pb-0">
             <button 
              onClick={() => setActiveCategoryId('all')}
              className={`px-4 py-2 font-comic-header uppercase text-sm border-2 transition-all
                ${activeCategoryId === 'all' ? 'bg-fibeg-yellow text-black border-white' : 'border-white/20 hover:bg-white/10'}`}
             >
               {t.allCollections}
             </button>
             {categories.map(cat => (
               <button 
                key={cat.id}
                onClick={() => setActiveCategoryId(cat.id)}
                className={`px-4 py-2 font-comic-header uppercase text-sm border-2 transition-all
                  ${activeCategoryId === cat.id ? 'bg-fibeg-red text-white border-white' : 'border-white/20 hover:bg-white/10'}`}
               >
                 {cat.name[currentLang]}
               </button>
             ))}
          </div>
        </div>
      </div>

      {/* Current Collection Context */}
      {activeCategory && (
        <div className="max-w-7xl mx-auto px-4 mb-12 animate-in fade-in slide-in-from-top-4">
          <div className="flex items-center gap-4 mb-4">
             <Layers size={32} className="text-fibeg-red" />
             <h3 className="text-4xl font-comic-header uppercase dark:text-white leading-none">
               Collection : <span className="text-fibeg-red">{activeCategory.name[currentLang]}</span>
             </h3>
          </div>
          <p className="font-comic-body text-xl text-gray-500 dark:text-gray-400 max-w-3xl ml-12">
            {activeCategory.description[currentLang]}
          </p>
        </div>
      )}

      {/* High-End Exhibition Grid */}
      <div className="max-w-7xl mx-auto px-4 pb-20">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {filteredGallery.length > 0 ? filteredGallery.map((item, idx) => (
            <div 
              key={item.id}
              className="break-inside-avoid relative group bg-white dark:bg-gray-800 border-4 border-black shadow-comic hover:-translate-y-2 transition-all duration-500 overflow-hidden cursor-pointer"
              onClick={() => setSelectedItem(item)}
            >
              {/* Art Piece Label (Mini Cartel) - Visible on Hover */}
              <div className="absolute top-4 left-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                 <div className="bg-black text-white px-3 py-1 font-comic-header text-xs uppercase border-2 border-white shadow-sm">
                   {item.author}
                 </div>
              </div>

              {/* Main Visual */}
              <div className="relative overflow-hidden">
                <img 
                  src={item.url} 
                  alt={item.title[currentLang]} 
                  className="w-full h-auto block grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Immersive Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                   <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                     <p className="text-fibeg-yellow font-comic-header text-lg uppercase mb-1">{item.author}</p>
                     <h4 className="text-white font-comic-header text-3xl uppercase leading-tight mb-4">
                       {item.title[currentLang]}
                     </h4>
                     <div className="flex gap-4">
                        <span className="flex items-center gap-1 text-white/60 text-xs font-bold uppercase"><Calendar size={12}/> {item.year}</span>
                        <span className="flex items-center gap-1 text-white/60 text-xs font-bold uppercase"><Tag size={12}/> {item.tags[0]}</span>
                     </div>
                   </div>
                </div>
              </div>

              {/* Decorative Frame Elements */}
              <div className="absolute bottom-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-fibeg-yellow border-2 border-black p-3 shadow-sm hover:scale-110 transition-transform">
                   <ZoomIn size={24} className="text-black" />
                </div>
              </div>
            </div>
          )) : (
            <div className="col-span-full py-32 text-center bg-white/50 dark:bg-gray-800/50 border-8 border-dashed border-black/10">
               <ImageIcon size={80} className="mx-auto text-gray-300 mb-6 animate-pulse" />
               <p className="font-comic-header text-3xl text-gray-400 uppercase tracking-widest">{t.empty}</p>
            </div>
          )}
        </div>
      </div>

      {/* FULL-SCREEN MUSEUM LIGHTBOX */}
      {selectedItem && (
        <div className="fixed inset-0 z-[100] bg-black/98 backdrop-blur-2xl flex items-center justify-center p-4 md:p-12 overflow-y-auto">
           {/* Navigation Buttons */}
           <button 
              onClick={() => setSelectedItem(null)}
              className="fixed top-6 right-6 z-[110] bg-fibeg-red text-white border-4 border-black p-4 shadow-comic hover:rotate-90 transition-all active:scale-95"
              title={t.close}
            >
              <X size={32} />
            </button>

            <div className="max-w-8xl w-full flex flex-col lg:flex-row gap-12 lg:gap-20 animate-in zoom-in-95 duration-300 py-10 items-center">
              
              {/* IMMERSIVE ART DISPLAY */}
              <div className="lg:w-3/5 flex items-center justify-center">
                 <div className="relative group/view">
                    <div className="bg-white p-4 border-[16px] border-black shadow-comic-white transition-all group-hover/view:shadow-none">
                       <img 
                          src={selectedItem.url} 
                          className="max-w-full max-h-[85vh] object-contain cursor-zoom-in" 
                          alt="" 
                       />
                    </div>
                    {/* Artistic watermark for the festival */}
                    <div className="absolute -bottom-10 right-4 font-comic-header text-white/20 text-4xl pointer-events-none select-none">
                       FIBEG ARCHIVES 2025
                    </div>
                 </div>
              </div>

              {/* THE ART RECORD (CARTEL) */}
              <div className="lg:w-2/5 w-full">
                 <div className="bg-white dark:bg-gray-900 border-[10px] border-black p-10 shadow-comic relative overflow-visible">
                    {/* Collection Ribbon */}
                    <div className="absolute -top-12 left-10 bg-fibeg-yellow border-4 border-black px-6 py-2 font-comic-header text-2xl rotate-[-3deg] shadow-comic z-10 flex items-center gap-2">
                       <Award size={24} /> {t.artworkDetails}
                    </div>

                    <div className="mt-4">
                       <h2 className="text-5xl md:text-7xl font-comic-header uppercase leading-none mb-8 dark:text-white group-hover:text-fibeg-red transition-colors">
                         {selectedItem.title[currentLang]}
                       </h2>

                       {/* Institutional Data Grid */}
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10 pb-8 border-b-4 border-dashed border-black/10 dark:border-white/10">
                          <div className="space-y-1">
                             <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1"><User size={12}/> {t.author}</p>
                             <p className="font-comic-header text-2xl dark:text-white uppercase leading-none">{selectedItem.author}</p>
                          </div>
                          <div className="space-y-1">
                             <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1"><History size={12}/> {t.year}</p>
                             <p className="font-comic-header text-2xl dark:text-white uppercase leading-none">{selectedItem.year}</p>
                          </div>
                          <div className="space-y-1 md:col-span-2">
                             <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1"><Tag size={12}/> {t.collection}</p>
                             <p className="font-comic-header text-2xl dark:text-white uppercase leading-none">
                                {categories.find(c => c.id === selectedItem.categoryId)?.name[currentLang] || 'FIBEG Official'}
                             </p>
                          </div>
                       </div>

                       {/* Artistic Context */}
                       <div className="mb-10">
                          <h5 className="font-comic-header text-lg uppercase text-fibeg-red mb-3 flex items-center gap-2">
                             <Info size={18}/> {t.context}
                          </h5>
                          <p className="font-comic-body text-2xl leading-relaxed text-gray-700 dark:text-gray-200 italic">
                             "{selectedItem.description[currentLang]}"
                          </p>
                       </div>

                       {/* Tags & Action Row */}
                       <div className="flex flex-wrap items-center justify-between gap-6">
                          <div className="flex flex-wrap gap-2">
                             {selectedItem.tags.map(tag => (
                               <span key={tag} className="bg-gray-100 dark:bg-gray-800 border-2 border-black px-3 py-1 text-[10px] font-bold uppercase tracking-widest">#{tag}</span>
                             ))}
                          </div>
                          <button className="flex items-center gap-2 font-comic-header uppercase text-sm hover:text-fibeg-red transition-colors border-b-2 border-transparent hover:border-fibeg-red pb-1">
                             <Share2 size={16}/> {currentLang === 'pl' ? 'Sankude' : 'Partager'}
                          </button>
                       </div>
                    </div>
                 </div>
              </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default GalleryPage;
