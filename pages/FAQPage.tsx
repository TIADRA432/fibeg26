
import React, { useState, useMemo } from 'react';
import SectionTitle from '../components/SectionTitle';
import { FAQItem, FAQCategoryType } from '../types';
import { 
  Search, ChevronDown, MessageCircle, HelpCircle, Palette, 
  ShieldCheck, Briefcase, Camera, ShoppingCart, Send, 
  LayoutGrid, Info, Star, Users, Award, BookOpen, ExternalLink
} from 'lucide-react';

interface FAQPageProps {
  faqItems: FAQItem[];
  currentLang: 'fr' | 'en' | 'pl';
}

const FAQPage: React.FC<FAQPageProps> = ({ faqItems, currentLang }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<FAQCategoryType | 'tous'>('tous');
  const [openId, setOpenId] = useState<string | null>(null);

  const t: any = {
    fr: {
      title: "Centre d'Assistance",
      subtitle: "Tout savoir sur le FIBEG 2025",
      search: "Une question ? Cherchez dans nos bulles...",
      popular: "Questions les plus posées",
      categories: "Thématiques",
      noResults: "Oups ! Aucune bulle ne contient cette réponse...",
      contactTitle: "Encore des doutes ?",
      contactDesc: "Nos commissaires sont là pour éclaircir votre lanterne.",
      contactBtn: "Envoyer un message au QG",
      all: "Toutes les bulles",
      cat_général: "Général",
      cat_concours: "Concours Dessin",
      cat_parents: "Parents & Jeunes",
      cat_ateliers: "Ateliers & Formation",
      cat_partenaires: "Partenaires",
      cat_presse: "Presse & Médias",
      cat_boutique: "E-Boutique"
    },
    en: {
      title: "Support Center",
      subtitle: "Everything about FIBEG 2025",
      search: "Got a question? Search our speech bubbles...",
      popular: "Most Asked Questions",
      categories: "Categories",
      noResults: "Oops! No bubbles found with that answer...",
      contactTitle: "Still have doubts?",
      contactDesc: "Our commissioners are here to enlighten you.",
      contactBtn: "Message the HQ",
      all: "All Bubbles",
      cat_général: "General",
      cat_concours: "Drawing Contest",
      cat_parents: "Parents & Youth",
      cat_ateliers: "Workshops & Training",
      cat_partenaires: "Partnerships",
      cat_presse: "Press & Media",
      cat_boutique: "E-Shop"
    },
    pl: {
      title: "Yamɗe e Jaabaawu",
      subtitle: "Anndude ko woni e FIBEG 2025",
      search: "No mballir-maa mi? Dabaade ɗoo...",
      popular: "Yamɗe lolluɗe",
      categories: "Pecce",
      noResults: "Alaa jaabaawu heɓaa hen...",
      contactTitle: "A heɓaali kof ?",
      contactDesc: "Winndu men mballen-maa kof.",
      contactBtn: "Winndu to QG",
      all: "Kof",
      cat_général: "Kof",
      cat_concours: "Arondir Nate",
      cat_parents: "Mawɓe e Cukaloy",
      cat_ateliers: "Ekkitagol",
      cat_partenaires: "Wallitondiral",
      cat_presse: "Kabaaru",
      cat_boutique: "Yeeyirde"
    }
  }[currentLang];

  const categories: { type: FAQCategoryType; icon: any; color: string }[] = [
    { type: 'général', icon: <HelpCircle size={20}/>, color: 'fibeg-yellow' },
    { type: 'concours', icon: <Palette size={20}/>, color: 'fibeg-red' },
    { type: 'parents', icon: <Users size={20}/>, color: 'fibeg-orange' },
    { type: 'ateliers', icon: <Award size={20}/>, color: 'indigo-500' },
    { type: 'partenaires', icon: <Briefcase size={20}/>, color: 'blue-500' },
    { type: 'presse', icon: <Camera size={20}/>, color: 'green-500' },
    { type: 'boutique', icon: <ShoppingCart size={20}/>, color: 'purple-500' }
  ];

  const filteredItems = useMemo(() => {
    return faqItems.filter(item => {
      const q = item.question[currentLang] || "";
      const a = item.answer[currentLang] || "";
      const matchesSearch = q.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           a.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === 'tous' || item.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [faqItems, searchTerm, activeCategory, currentLang]);

  const popularItems = useMemo(() => faqItems.filter(i => i.popular).slice(0, 3), [faqItems]);

  return (
    <div className="pt-24 pb-20 bg-amber-50 dark:bg-fibeg-dark min-h-screen px-4 transition-colors">
      <SectionTitle title={t.title} subtitle={t.subtitle} color="red" />

      {/* Hero Search Area */}
      <div className="max-w-4xl mx-auto mb-20 text-center">
        <div className="relative group mb-8">
          <div className="absolute -inset-1 bg-black rounded-2xl blur opacity-10 group-focus-within:opacity-20 transition duration-1000"></div>
          <div className="relative">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-fibeg-red transition-colors" size={32} />
            <input 
              type="text" 
              placeholder={t.search}
              className="w-full pl-20 pr-8 py-6 border-8 border-black font-comic-body text-2xl shadow-comic focus:outline-none dark:bg-gray-800 dark:text-white dark:border-white transition-all focus:-translate-y-1"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Popular Tags */}
        {!searchTerm && (
          <div className="flex flex-wrap justify-center gap-4 animate-in fade-in duration-700">
             <span className="font-comic-header uppercase text-gray-400 mr-2 flex items-center gap-2"><Star size={16}/> {t.popular} :</span>
             {popularItems.map(item => (
               <button 
                key={item.id}
                onClick={() => { setOpenId(item.id); setActiveCategory('tous'); }}
                className="bg-white dark:bg-gray-700 border-2 border-black px-4 py-1 font-comic-header uppercase text-sm hover:bg-fibeg-yellow transition-colors shadow-sm"
               >
                 {item.question[currentLang].slice(0, 30)}...
               </button>
             ))}
          </div>
        )}
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Navigation / Filtres */}
        <nav className="lg:col-span-3 space-y-6">
           <div className="bg-white dark:bg-gray-800 border-4 border-black p-6 shadow-comic">
              <h3 className="font-comic-header text-2xl uppercase mb-6 flex items-center gap-2 dark:text-white border-b-2 border-black pb-2">
                <LayoutGrid size={24}/> {t.categories}
              </h3>
              <div className="space-y-2">
                <button 
                  onClick={() => setActiveCategory('tous')}
                  className={`w-full flex items-center justify-between p-3 font-comic-header uppercase text-sm border-2 transition-all
                    ${activeCategory === 'tous' ? 'bg-fibeg-red text-white border-black shadow-sm' : 'border-transparent hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white'}`}
                >
                  <span>{t.all}</span>
                  <BookOpen size={16}/>
                </button>
                {categories.map(cat => (
                  <button 
                    key={cat.type}
                    onClick={() => setActiveCategory(cat.type)}
                    className={`w-full flex items-center justify-between p-3 font-comic-header uppercase text-sm border-2 transition-all
                      ${activeCategory === cat.type ? 'bg-fibeg-yellow text-black border-black shadow-sm' : 'border-transparent hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white'}`}
                  >
                    <span>{t[`cat_${cat.type}`]}</span>
                    {cat.icon}
                  </button>
                ))}
              </div>
           </div>

           {/* Contact Support Box */}
           <div className="bg-black text-white border-4 border-black p-6 shadow-comic rotate-1">
              <h4 className="font-comic-header text-xl uppercase text-fibeg-yellow mb-2">{t.contactTitle}</h4>
              <p className="font-comic-body text-sm mb-6 text-gray-400">{t.contactDesc}</p>
              <button className="w-full bg-white text-black font-comic-header py-3 uppercase text-sm hover:bg-fibeg-yellow transition-colors flex items-center justify-center gap-2">
                <Send size={16}/> {t.contactBtn}
              </button>
           </div>
        </nav>

        {/* Liste des questions */}
        <div className="lg:col-span-9 space-y-10">
          {filteredItems.length > 0 ? filteredItems.map(item => (
            <div key={item.id} className="group relative">
              {/* Question: Comic Speech Bubble */}
              <div 
                onClick={() => setOpenId(openId === item.id ? null : item.id)}
                className={`cursor-pointer p-8 border-4 border-black relative transition-all rounded-[2rem] rounded-bl-none shadow-comic
                  ${openId === item.id ? 'bg-fibeg-red text-white' : 'bg-white hover:bg-gray-50 dark:bg-gray-800 dark:text-white'}`}
              >
                {/* Bubble tail */}
                <div className={`absolute -bottom-6 left-0 w-10 h-10 border-l-4 border-b-4 border-black transform -skew-x-[45deg] ${openId === item.id ? 'bg-fibeg-red' : 'bg-white dark:bg-gray-800'}`} />
                
                <div className="flex justify-between items-center gap-4">
                  <div className="flex items-center gap-4">
                    <span className="shrink-0 w-10 h-10 bg-black/5 rounded-full flex items-center justify-center font-comic-header text-xl">?</span>
                    <h4 className="font-comic-header text-2xl md:text-3xl uppercase tracking-tight leading-tight">
                      {item.question[currentLang]}
                    </h4>
                  </div>
                  <ChevronDown size={32} className={`shrink-0 transition-transform duration-500 ${openId === item.id ? 'rotate-180' : ''}`} />
                </div>
              </div>

              {/* Answer: Narrative Panel */}
              {openId === item.id && (
                <div className="mt-12 ml-4 md:ml-12 animate-in slide-in-from-top-4 duration-500">
                  <div className="bg-white dark:bg-gray-900 border-8 border-black p-10 shadow-comic-white relative dark:shadow-comic">
                    <div className="absolute -top-8 -right-8 w-20 h-20 bg-fibeg-yellow border-4 border-black rounded-full flex items-center justify-center animate-bounce">
                       <MessageCircle size={40} className="text-black" />
                    </div>
                    
                    <p className="font-comic-body text-2xl leading-relaxed text-gray-800 dark:text-gray-100 whitespace-pre-wrap">
                      {item.answer[currentLang]}
                    </p>

                    <div className="mt-10 pt-6 border-t-2 border-dashed border-gray-200 dark:border-gray-700 flex flex-wrap items-center justify-between gap-4">
                       <div className="flex items-center gap-2">
                          <span className={`w-3 h-3 rounded-full bg-${categories.find(c => c.type === item.category)?.color || 'fibeg-yellow'}`} />
                          <span className="font-comic-header uppercase text-gray-400 text-sm tracking-widest">{t[`cat_${item.category}`]}</span>
                       </div>
                       <div className="flex gap-4">
                          <button className="text-[10px] font-bold uppercase text-gray-400 hover:text-fibeg-red flex items-center gap-1">
                             <ExternalLink size={12}/> Lien permanent
                          </button>
                       </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )) : (
            <div className="text-center py-32 bg-white/30 dark:bg-gray-800/30 border-8 border-dashed border-black/10 dark:border-white/10 p-12 relative overflow-hidden">
              <HelpCircle size={120} className="mx-auto text-gray-200 dark:text-gray-700 mb-8 animate-float" />
              <p className="font-comic-header text-4xl text-gray-400 dark:text-gray-500 uppercase">{t.noResults}</p>
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-fibeg-red opacity-5 rounded-full" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
