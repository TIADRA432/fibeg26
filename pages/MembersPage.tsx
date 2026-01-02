
import React from 'react';
import SectionTitle from '../components/SectionTitle';
import ComicCard from '../components/ComicCard';
import { Member } from '../types';
// Added Users to the imports from lucide-react to fix the 'Cannot find name Users' error
import { Quote, Shield, UserCheck, Heart, Star, Sparkles, BookOpen, Fingerprint, Users } from 'lucide-react';

interface MembersPageProps {
  members: Member[];
  currentLang: 'fr' | 'en' | 'pl';
}

/**
 * Page Membres Premium - "Le Panthéon des Héros du FIBEG"
 * Présente l'équipe sous forme de fiches de personnages de bande dessinée.
 */
const MembersPage: React.FC<MembersPageProps> = ({ members, currentLang }) => {
  const t: any = {
    fr: {
      commissariat: "Commissariat Général",
      comite: "Comité d'Organisation",
      operationnel: "Équipe & Bénévoles",
      vision: "La Vision du Héros",
      quote: "Sa Bulle",
      stats: "Attributs",
      power: "Spécialité",
      empty: "Le Panthéon est en cours de dessin...",
      thanks: "Un grand merci à l'ombre qui fait briller la lumière."
    },
    en: {
      commissariat: "General Commissioner",
      comite: "Organizing Committee",
      operationnel: "Staff & Volunteers",
      vision: "Hero's Vision",
      quote: "Speech Bubble",
      stats: "Attributes",
      power: "Specialty",
      empty: "The Hall of Fame is being drawn...",
      thanks: "A huge thanks to those in the shadows making the light shine."
    },
    pl: {
      commissariat: "Kommiseer Mawɗo",
      comite: "Fedde yuɓɓinoore",
      operationnel: "Gollotooɓe e Wallitooɓe",
      vision: "Yi'annde Naalanko",
      quote: "Konngol",
      stats: "Golle",
      power: "Ganndal",
      empty: "Fedde nden no winndee...",
      thanks: "A jaraama wallitooɓe men kof."
    }
  }[currentLang];

  // Grouping members by rank for strategic hierarchy
  const commissaires = members.filter(m => m.rank === 'commissaire');
  const comite = members.filter(m => m.rank === 'comite');
  const staff = members.filter(m => m.rank === 'operationnel');

  /**
   * Renders a "Character Sheet" styled card for team members
   */
  const renderCharacterCard = (m: Member, size: 'large' | 'medium' | 'small' = 'medium') => {
    const isLarge = size === 'large';
    const isSmall = size === 'small';

    return (
      <ComicCard 
        key={m.id} 
        className={`flex flex-col relative group overflow-visible transition-all duration-500 
          ${isLarge ? 'md:flex-row gap-10 p-10 border-[8px] bg-white dark:bg-gray-800' : 'p-6 bg-white dark:bg-gray-800'}`}
      >
        {/* CHARACTER CLASS BADGE */}
        <div className={`absolute -top-6 -right-4 z-10 border-4 border-black px-6 py-2 font-comic-header text-lg shadow-comic uppercase tracking-widest transition-transform group-hover:scale-110 
          ${m.rank === 'commissaire' ? 'bg-fibeg-red text-white rotate-6' : m.rank === 'comite' ? 'bg-fibeg-orange text-black -rotate-3' : 'bg-fibeg-yellow text-black rotate-2'}`}>
          <div className="flex items-center gap-2">
            {m.rank === 'commissaire' ? <Shield size={20}/> : m.rank === 'comite' ? <Star size={20}/> : <Heart size={20}/>}
            {m.role[currentLang]}
          </div>
        </div>

        {/* CHARACTER PORTRAIT */}
        <div className={`${isLarge ? 'w-full md:w-2/5' : 'w-full mb-6'} relative`}>
          <div className="aspect-[3/4] border-4 border-black bg-gray-100 overflow-hidden shadow-comic rotate-[-1deg] group-hover:rotate-0 transition-all duration-500">
            <img 
              src={m.imageUrl || 'https://placehold.co/600x800?text=FIBEG+HERO'} 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110" 
              alt={m.name} 
            />
            {/* Ink splash effect overlay */}
            <div className="absolute inset-0 bg-fibeg-red/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          </div>
          {/* Decorative Comic halftone circles */}
          <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-fibeg-yellow rounded-full border-4 border-black -z-10 animate-pulse" />
        </div>

        {/* CHARACTER INTEL */}
        <div className="flex-grow flex flex-col justify-center">
          <div className="mb-6">
            <h3 className={`${isLarge ? 'text-6xl' : 'text-3xl'} font-comic-header uppercase dark:text-white leading-none mb-1 group-hover:text-fibeg-red transition-colors`}>
              {m.name}
            </h3>
            <div className="flex items-center gap-2 text-fibeg-orange font-bold uppercase text-xs tracking-[0.2em]">
              <Fingerprint size={14}/> {m.role[currentLang]}
            </div>
          </div>

          <div className="relative mb-6">
            <div className="absolute -left-4 top-0 w-1 h-full bg-fibeg-red" />
            <h4 className="font-comic-header text-sm uppercase text-gray-400 mb-2 flex items-center gap-2">
              <BookOpen size={14}/> {t.vision}
            </h4>
            <p className="font-comic-body text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed italic">
              {m.bio[currentLang]}
            </p>
          </div>

          {/* ATTRIBUTES / STATS (Adds to the character sheet vibe) */}
          <div className="grid grid-cols-2 gap-4 mb-8">
             <div className="border-2 border-black/10 dark:border-white/10 p-2">
                <p className="text-[10px] font-bold uppercase text-gray-400">{t.power}</p>
                <p className="font-comic-header text-sm dark:text-gray-200">{m.role[currentLang]}</p>
             </div>
             <div className="border-2 border-black/10 dark:border-white/10 p-2">
                <p className="text-[10px] font-bold uppercase text-gray-400">XP</p>
                <p className="font-comic-header text-sm dark:text-gray-200">FIBEG 2025</p>
             </div>
          </div>

          {/* SPEECH BUBBLE FOR QUOTE */}
          {m.quote && m.quote[currentLang] && (
            <div className="mt-auto relative bg-fibeg-yellow border-4 border-black p-6 shadow-comic rotate-1 group-hover:rotate-0 transition-transform">
              <Quote className="absolute -top-4 -left-4 bg-white border-2 border-black p-1 rounded-full text-black" size={32} fill="currentColor"/>
              <p className="font-comic-header text-xl uppercase leading-tight text-black italic">
                "{m.quote[currentLang]}"
              </p>
              {/* Bubble tail */}
              <div className="absolute -bottom-4 left-6 w-6 h-6 bg-fibeg-yellow border-r-4 border-b-4 border-black transform rotate-45" />
            </div>
          )}
        </div>
      </ComicCard>
    );
  };

  return (
    <div className="pt-24 pb-20 bg-fibeg-pattern dark:bg-fibeg-dark min-h-screen px-4 transition-colors">
      
      {/* 1. SECTION COMMISSARIAT : L'ÉLITE */}
      {commissaires.length > 0 && (
        <section className="max-w-6xl mx-auto mb-32">
          <SectionTitle title={t.commissariat} subtitle="La Direction Stratégique" color="red" />
          <div className="grid grid-cols-1 gap-16 mt-16">
            {commissaires.map(m => renderCharacterCard(m, 'large'))}
          </div>
        </section>
      )}

      {/* 2. SECTION COMITÉ : LES PILIERS */}
      {comite.length > 0 && (
        <section className="max-w-7xl mx-auto mb-32">
          <SectionTitle title={t.comite} subtitle="Le Cœur de l'Action" color="orange" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">
            {comite.map(m => renderCharacterCard(m, 'medium'))}
          </div>
        </section>
      )}

      {/* 3. SECTION OPÉRATIONNELLE : L'ARMÉE DE L'OMBRE */}
      {staff.length > 0 && (
        <section className="max-w-7xl mx-auto relative">
          <div className="absolute inset-0 bg-white/50 dark:bg-black/20 border-[10px] border-dashed border-black/10 dark:border-white/10 -m-4 lg:-m-8 pointer-events-none" />
          
          <div className="relative z-10 p-8 lg:p-16">
            <SectionTitle title={t.operationnel} subtitle="Nos Héros de Terrain" color="yellow" />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
              {staff.map(m => (
                <div key={m.id} className="bg-white dark:bg-gray-800 border-4 border-black p-5 shadow-comic flex items-center gap-4 group hover:-translate-y-2 transition-all">
                  <div className="w-16 h-16 rounded-full border-4 border-black overflow-hidden bg-gray-100 flex-shrink-0 shadow-sm transition-transform group-hover:scale-110">
                    <img src={m.imageUrl || 'https://placehold.co/200x200?text=FIBEG'} className="w-full h-full object-cover" alt={m.name} />
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-comic-header uppercase text-lg dark:text-white leading-none mb-1 group-hover:text-fibeg-red transition-colors">{m.name}</h4>
                    <p className="text-[10px] text-fibeg-red font-bold uppercase tracking-widest">{m.role[currentLang]}</p>
                  </div>
                  <Sparkles size={16} className="text-fibeg-yellow opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
            
            <div className="mt-20 text-center">
              <div className="inline-block bg-black text-white dark:bg-white dark:text-black border-4 border-black dark:border-white px-10 py-6 shadow-comic transform -rotate-1">
                <p className="font-comic-header text-2xl uppercase flex items-center justify-center gap-4">
                  <Heart className="text-fibeg-red animate-pulse" fill="currentColor" size={32}/> 
                  {t.thanks}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* EMPTY STATE */}
      {members.length === 0 && (
        <div className="py-40 text-center max-w-xl mx-auto">
          <div className="relative inline-block mb-10">
            <Users size={120} className="text-gray-200 dark:text-gray-700 animate-float" />
            <Shield size={48} className="absolute -bottom-4 -right-4 text-fibeg-red animate-bounce" />
          </div>
          <p className="font-comic-header text-4xl text-gray-400 dark:text-gray-600 uppercase tracking-tighter">
            {t.empty}
          </p>
        </div>
      )}
    </div>
  );
};

export default MembersPage;
