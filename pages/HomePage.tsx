
import React from 'react';
import SectionTitle from '../components/SectionTitle';
import CountDown from '../components/CountDown';
import ComicCard from '../components/ComicCard';
import { IMAGES } from '../data/images';
import { Palette, Calendar, Users, ArrowRight, MessageCircle, Star, Award, Zap, Heart, Globe } from 'lucide-react';

interface HomePageProps {
  onViewChange: (view: any) => void;
  scrollY: number;
  currentLang: 'fr' | 'en' | 'pl';
}

/**
 * Page d'accueil Premium & Immersive FIBEG 2025
 * Conçue comme une narration visuelle (Comic Book Experience)
 */
const HomePage: React.FC<HomePageProps> = ({ onViewChange, scrollY, currentLang }) => {
  
  const t: any = {
    fr: {
      hero: { title: "FIBEG", year: "25", slogan: "L'Art de la Bulle, l'Âme de la Guinée", date: "19-21 Déc. 2025", place: "Conakry", cta_contest: "🎨 Participer au Concours", cta_program: "📅 Le Programme" },
      why: { title: "Pourquoi le FIBEG ?", desc: "Plus qu'un festival, une mission de transmission et de mémoire pour le 9ème art africain.", point1: "Promouvoir la BD Locale", point2: "Former les Jeunes Talents", point3: "Échanger avec le Monde" },
      highlights: { title: "Temps Forts", subtitle: "Ne manquez rien de l'aventure" },
      contest: { title: "Le Grand Concours 2025", desc: "Montrez votre talent au monde ! Inscriptions ouvertes pour tous les jeunes dessinateurs.", cta: "S'inscrire Maintenant" },
      partners: { title: "Nos Soutiens", subtitle: "Ceux qui font briller la bulle" },
      cta_final: { title: "Dessinons le futur ensemble", sub: "Rejoignez la communauté FIBEG" }
    },
    en: {
      hero: { title: "FIBEG", year: "25", slogan: "Art of the Bubble, Soul of Guinea", date: "Dec 19-21, 2025", place: "Conakry", cta_contest: "🎨 Join the Contest", cta_program: "📅 Discover Program" },
      why: { title: "Why FIBEG?", desc: "More than a festival, a mission of transmission and memory for African 9th art.", point1: "Promote Local Comics", point2: "Train Young Talents", point3: "Exchange with the World" },
      highlights: { title: "Highlights", subtitle: "Don't miss the adventure" },
      contest: { title: "The 2025 Grand Contest", desc: "Show your talent to the world! Registration open for all young artists.", cta: "Register Now" },
      partners: { title: "Our Supporters", subtitle: "Making the bubble shine" },
      cta_final: { title: "Let's draw the future together", sub: "Join the FIBEG community" }
    },
    pl: {
      hero: { title: "FIBEG", year: "25", slogan: "Nate e Bulle, Pinal Ginee", date: "19-21 Des. 2025", place: "Konaakiri", cta_contest: "🎨 Tawtora Arondir", cta_program: "📅 Golluru Fedde" },
      why: { title: "Ko haajir-ɗen FIBEG?", desc: "Wana mawningol kof, ko gollal sabaabu pinal nate Afrik.", point1: "Mawninde Nate Men", point2: "Ekkitinde Sukaaɓe", point3: "Jeewte e Aduna on" },
      highlights: { title: "Golle Mawninirɗe", subtitle: "Hoto luttu e gollal ngal" },
      contest: { title: "Arondir Nate 2025", desc: "Hollo naalankaaku maa! Winndagol heɓi wonande sukaaɓe kof.", cta: "Winndagol Jooni" },
      partners: { title: "Wallitooɓe Men", subtitle: "Ko ɓe ballitooɓe fedde nden" },
      cta_final: { title: "Winnɗen jaango e ballondiral", sub: "Wartu e nder fedde FIBEG" }
    }
  }[currentLang];

  const GUEST_LIST = [
    { id: 'g1', name: 'Daniel Couriol', img: IMAGES.DANIEL, role: 'Maître Caricature' },
    { id: 'g2', name: 'John Curtis', img: IMAGES.CURTIS, role: 'Illustration' },
    { id: 'g3', name: 'Jean Monthe', img: IMAGES.MONTHE, role: 'BD Afrique' },
    { id: 'g4', name: 'Martial Gauthier', img: IMAGES.GAUTHIER, role: 'Concept Art' },
    { id: 'g5', name: 'Sedina Sow', img: IMAGES.SEYDINA, role: 'Ligne Claire' },
    { id: 'g6', name: 'Nana Diaby', img: IMAGES.NANA, role: 'Commissaire' },
  ];

  return (
    <div className="bg-white dark:bg-fibeg-dark overflow-hidden">
      
      {/* 1. HERO SECTION : La Couverture de BD Vivante */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 px-4">
        {/* Fond Narratif */}
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center grayscale opacity-20 dark:opacity-10"
            style={{ backgroundImage: `url('${IMAGES.GALLERY[2]}')`, transform: `scale(${1 + scrollY * 0.0005})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-fibeg-yellow/20 via-transparent to-white dark:to-fibeg-dark" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Texte d'impact */}
          <div className="text-center lg:text-left animate-in slide-in-from-left duration-700">
            <div className="inline-block bg-fibeg-red text-white border-4 border-black px-6 py-2 shadow-comic rotate-[-2deg] mb-6 animate-wiggle">
              <span className="font-comic-header text-2xl uppercase tracking-widest">{t.hero.date} — {t.hero.place}</span>
            </div>
            
            <h1 className="text-8xl md:text-[12rem] font-comic-header text-black dark:text-white leading-none mb-4 drop-shadow-[8px_8px_0_rgba(220,20,60,1)] uppercase">
              {t.hero.title}<span className="text-fibeg-yellow">{t.hero.year}</span>
            </h1>
            
            <p className="text-3xl md:text-5xl font-comic-header text-gray-800 dark:text-gray-200 mb-10 max-w-xl leading-tight">
              {t.hero.slogan}
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
              <button 
                onClick={() => onViewChange('faq')} // En attendant la page dédiée concours
                className="bg-fibeg-yellow border-8 border-black px-10 py-5 font-comic-header text-3xl shadow-comic hover:-translate-y-2 active:translate-y-0 transition-all flex items-center justify-center gap-3 group"
              >
                {t.hero.cta_contest}
                <ArrowRight size={32} className="group-hover:translate-x-2 transition-transform" />
              </button>
              <button 
                onClick={() => onViewChange('timeline')}
                className="bg-white dark:bg-gray-800 dark:text-white border-8 border-black px-10 py-5 font-comic-header text-3xl shadow-comic hover:-translate-y-2 active:translate-y-0 transition-all"
              >
                {t.hero.cta_program}
              </button>
            </div>
          </div>

          {/* Mascotte & Visuel Central */}
          <div className="relative flex justify-center items-center animate-in zoom-in duration-1000">
             <div className="relative w-full max-w-lg aspect-square border-[12px] border-black bg-white shadow-comic-white rotate-3 overflow-hidden">
                <img src={IMAGES.MASCOT} className="w-full h-full object-cover scale-110 hover:scale-125 transition-transform duration-700" alt="Mascotte FIBEG" />
                <div className="absolute bottom-6 right-6 bg-fibeg-red text-white border-4 border-black px-4 py-2 font-comic-header text-xl rotate-[-6deg] shadow-comic">
                   SIMANDOU 2040 !
                </div>
             </div>
             {/* Cercles de déco type BD */}
             <div className="absolute -top-10 -right-10 w-32 h-32 bg-fibeg-yellow border-4 border-black rounded-full -z-10 animate-blob" />
             <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-fibeg-orange border-4 border-black rounded-full -z-10 animate-blob animation-delay-2000" />
          </div>
        </div>
      </section>

      {/* 2. SECTION MISSION : Bulles de Dialogue */}
      <section className="py-24 bg-fibeg-pattern dark:bg-fibeg-dark transition-colors px-4">
        <div className="max-w-5xl mx-auto">
          <SectionTitle title={t.why.title} subtitle="Notre ADN" color="orange" />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12">
             {[
               { icon: <Palette size={48}/>, text: t.why.point1, color: 'bg-fibeg-yellow' },
               { icon: <Award size={48}/>, text: t.why.point2, color: 'bg-fibeg-red text-white' },
               { icon: <Globe size={48}/>, text: t.why.point3, color: 'bg-fibeg-orange' }
             ].map((item, i) => (
               <div key={i} className={`relative p-8 border-4 border-black shadow-comic ${item.color} rounded-[2rem] rounded-bl-none transform ${i % 2 === 0 ? 'rotate-1' : '-rotate-1'} hover:rotate-0 transition-transform`}>
                  <div className="mb-6">{item.icon}</div>
                  <p className="font-comic-header text-2xl uppercase leading-tight">{item.text}</p>
                  {/* Tail of speech bubble */}
                  <div className={`absolute -bottom-4 left-0 w-8 h-8 border-l-4 border-b-4 border-black transform -skew-x-[45deg] ${item.color}`} />
               </div>
             ))}
          </div>
          <div className="mt-16 text-center">
             <p className="font-comic-body text-2xl md:text-3xl text-gray-700 dark:text-gray-300 italic max-w-3xl mx-auto">
               "{t.why.desc}"
             </p>
          </div>
        </div>
      </section>

      {/* 3. TEMPS FORTS : Grid Narrative */}
      <section className="py-24 bg-white dark:bg-fibeg-dark">
        <SectionTitle title={t.highlights.title} subtitle={t.highlights.subtitle} color="red" />
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
           {[
             { title: "Ateliers", icon: <Zap/>, desc: "Apprendre avec les maîtres." },
             { title: "Conférences", icon: <MessageCircle/>, desc: "Débattre du futur du 9ème art." },
             { title: "Concours", icon: <Award/>, desc: "Révéler les génies de demain." },
             { title: "Expo Géeante", icon: <Star/>, desc: "20 ans de BD Guinéenne." },
           ].map((h, i) => (
             <ComicCard key={i} className="group hover:bg-fibeg-yellow transition-colors">
                <div className="text-fibeg-red group-hover:text-black mb-4 transition-colors">{h.icon}</div>
                <h4 className="font-comic-header text-2xl uppercase mb-2">{h.title}</h4>
                <p className="font-comic-body text-gray-600 group-hover:text-black">{h.desc}</p>
             </ComicCard>
           ))}
        </div>
      </section>

      {/* 4. CONCOURS : Appel à l'action stratégique */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto bg-black text-white border-8 border-black shadow-comic relative overflow-hidden group">
           <div className="absolute inset-0 bg-fibeg-red opacity-10 group-hover:opacity-20 transition-opacity" />
           <div className="relative z-10 p-12 md:p-20 flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1 text-center md:text-left">
                 <h2 className="text-5xl md:text-7xl font-comic-header uppercase mb-6 leading-none tracking-tighter">
                   {t.contest.title}
                 </h2>
                 <p className="font-comic-body text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl">
                   {t.contest.desc}
                 </p>
                 <button 
                  onClick={() => onViewChange('faq')}
                  className="bg-fibeg-yellow text-black border-4 border-white px-12 py-5 font-comic-header text-3xl shadow-comic hover:-translate-y-2 transition-all uppercase"
                 >
                   {t.contest.cta}
                 </button>
              </div>
              <div className="w-full md:w-1/3 flex justify-center">
                 <div className="w-64 h-64 bg-white border-8 border-fibeg-red rounded-full flex items-center justify-center rotate-12 animate-float">
                    <Award size={120} className="text-fibeg-red" />
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* 5. INVITÉS : Cartes de Personnages */}
      <section className="py-24 bg-gray-50 dark:bg-fibeg-dark transition-colors px-4">
        <SectionTitle title="Les Héros" subtitle="Artistes & Invités" color="orange" />
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mt-12">
           {GUEST_LIST.map(g => (
             <div key={g.id} className="bg-white dark:bg-gray-800 border-4 border-black p-2 shadow-comic hover:-translate-y-2 transition-all group overflow-hidden">
                <div className="aspect-[3/4] border-2 border-black mb-4 overflow-hidden bg-gray-100">
                   <img src={g.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500" alt={g.name} />
                </div>
                <h5 className="font-comic-header text-lg uppercase text-center dark:text-white leading-tight">{g.name}</h5>
                <p className="text-[10px] font-bold text-fibeg-red text-center uppercase mt-1">{g.role}</p>
             </div>
           ))}
        </div>
        <div className="mt-16 text-center">
           <button onClick={() => onViewChange('members')} className="font-comic-header text-2xl uppercase border-b-4 border-black dark:text-white hover:text-fibeg-red transition-colors">
              Voir tous les invités <ArrowRight className="inline" size={20}/>
           </button>
        </div>
      </section>

      {/* 6. PARTENAIRES : Prestige & Soutien */}
      <section className="py-24 bg-white dark:bg-fibeg-dark transition-colors px-4">
         <SectionTitle title={t.partners.title} subtitle={t.partners.subtitle} color="yellow" />
         <div className="max-w-7xl mx-auto mt-12">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 items-center opacity-70 hover:opacity-100 transition-opacity">
               {Object.values(IMAGES.PARTNERS).slice(0, 12).map((p, i) => (
                 <a key={i} href={p.url} target="_blank" rel="noreferrer" className="flex justify-center grayscale hover:grayscale-0 transition-all hover:scale-110">
                    <img src={p.logo} alt="Partner" className="h-16 md:h-20 object-contain" />
                 </a>
               ))}
            </div>
         </div>
      </section>

      {/* 7. APPEL FINAL : Rejoindre l'Histoire */}
      <section className="py-32 bg-fibeg-yellow text-black border-y-8 border-black">
         <div className="max-w-4xl mx-auto text-center px-4">
            <h2 className="text-6xl md:text-8xl font-comic-header uppercase leading-none mb-6">
              {t.cta_final.title}
            </h2>
            <p className="font-comic-body text-2xl md:text-3xl font-bold mb-12 italic">
              "{t.cta_final.sub}"
            </p>
            <div className="flex flex-col sm:flex-row gap-8 justify-center">
               <button 
                onClick={() => onViewChange('shop')}
                className="bg-black text-white border-4 border-white px-12 py-5 font-comic-header text-3xl shadow-comic hover:-translate-y-2 transition-all uppercase"
               >
                 Boutique Officielle
               </button>
               <button 
                onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
                className="bg-fibeg-red text-white border-4 border-black px-12 py-5 font-comic-header text-3xl shadow-comic hover:-translate-y-2 transition-all uppercase"
               >
                 Haut de Page
               </button>
            </div>
         </div>
      </section>

    </div>
  );
};

export default HomePage;
