
import React from 'react';
import { Facebook, Instagram, Twitter, Star, ShoppingBag, History, HelpCircle, MapPin, Phone, Mail, ExternalLink, Zap } from 'lucide-react';

interface FooterProps {
  onViewChange: (view: any) => void;
}

/**
 * Composant Footer stylisé "Bande Dessinée"
 * Regroupe les contacts, la navigation rapide et les informations légales.
 */
const Footer: React.FC<FooterProps> = ({ onViewChange }) => {
  return (
    <footer className="bg-black text-white border-t-8 border-fibeg-yellow pt-16 pb-8 px-4 transition-colors">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 text-left">
        
        {/* Section 1 : Branding & Réseaux Sociaux */}
        <div>
          <h2 className="text-4xl font-comic-header text-fibeg-yellow mb-6 uppercase tracking-widest">FIBEG 2025</h2>
          <p className="font-comic-body text-gray-400 mb-6 italic leading-relaxed">
            Le rendez-vous incontournable du 9ème art en Guinée. Dessiner le futur ensemble.
          </p>
          <div className="flex gap-4">
            <a href="#" className="bg-white text-black p-2 border-2 border-black shadow-comic hover:bg-fibeg-yellow transition-colors"><Facebook size={20}/></a>
            <a href="#" className="bg-white text-black p-2 border-2 border-black shadow-comic hover:bg-fibeg-yellow transition-colors"><Instagram size={20}/></a>
            <a href="#" className="bg-white text-black p-2 border-2 border-black shadow-comic hover:bg-fibeg-yellow transition-colors"><Twitter size={20}/></a>
          </div>
        </div>

        {/* Section 2 : Navigation Rapide */}
        <div>
          <h3 className="font-comic-header text-2xl text-white mb-6 uppercase border-b-2 border-fibeg-red inline-block">Navigation</h3>
          <ul className="space-y-4 font-comic-body font-bold text-gray-400">
            <li><button onClick={() => onViewChange('home')} className="hover:text-fibeg-yellow flex items-center gap-2 uppercase"><Star size={14}/> Accueil</button></li>
            <li><button onClick={() => onViewChange('shop')} className="hover:text-fibeg-yellow flex items-center gap-2 uppercase"><ShoppingBag size={14}/> Boutique</button></li>
            <li><button onClick={() => onViewChange('timeline')} className="hover:text-fibeg-yellow flex items-center gap-2 uppercase"><History size={14}/> Histoire</button></li>
            <li><button onClick={() => onViewChange('faq')} className="hover:text-fibeg-yellow flex items-center gap-2 uppercase"><HelpCircle size={14}/> FAQ</button></li>
          </ul>
        </div>

        {/* Section 3 : Coordonnées Directes */}
        <div>
          <h3 className="font-comic-header text-2xl text-white mb-6 uppercase border-b-2 border-fibeg-orange inline-block">Contact</h3>
          <ul className="space-y-4 font-comic-body text-gray-400">
            <li className="flex items-start gap-3">
              <MapPin className="text-fibeg-yellow shrink-0" size={20}/>
              <span>Palais du Peuple,<br/>Conakry, République de Guinée</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="text-fibeg-yellow shrink-0" size={20}/>
              <span>+224 621 00 00 00</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="text-fibeg-yellow shrink-0" size={20}/>
              <span className="break-all">contact@fibeg-guinee.com</span>
            </li>
          </ul>
        </div>

        {/* Section 4 : Infos Légales */}
        <div>
          <h3 className="font-comic-header text-2xl text-white mb-6 uppercase border-b-2 border-fibeg-yellow inline-block">Informations</h3>
          <ul className="space-y-4 font-comic-body font-bold text-gray-400">
            <li><button className="hover:text-fibeg-yellow flex items-center gap-2 uppercase"><ExternalLink size={14}/> Mentions Légales</button></li>
            <li><button className="hover:text-fibeg-yellow flex items-center gap-2 uppercase"><ExternalLink size={14}/> Confidentialité</button></li>
            <li><button className="hover:text-fibeg-yellow flex items-center gap-2 uppercase"><ExternalLink size={14}/> Partenaires</button></li>
          </ul>
        </div>
      </div>

      {/* Copyright & Crédits */}
      <div className="border-t border-gray-800 pt-8 flex flex-col items-center">
        <p className="text-gray-500 text-[10px] md:text-sm mb-2 font-bold uppercase">
          © 2025 Festival International de la Bande Dessinée de Guinée. Tous droits réservés.
        </p>
        <p className="text-[10px] italic opacity-30 uppercase tracking-widest flex items-center gap-2">
          <Zap size={10}/> Propulsé par Tiadra Consortium Business <Zap size={10}/>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
