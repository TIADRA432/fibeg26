
import React, { useState } from 'react';
import { ArrowLeft, ShoppingCart, Truck, RefreshCw, ShieldCheck, Star, Share2, Plus, Minus, Info, Award, Heart } from 'lucide-react';
import { ShopItem } from '../types';
import ComicCard from '../components/ComicCard';
import SectionTitle from '../components/SectionTitle';

interface ProductPageProps {
  product: ShopItem;
  onBack: () => void;
  onAddToCart: (item: ShopItem, qty: number) => void;
  currentLang: 'fr' | 'en' | 'pl';
}

/**
 * Fiche Produit Immersive
 * Présentée comme un dossier d'artiste haute définition.
 */
const ProductPage: React.FC<ProductPageProps> = ({ product, onBack, onAddToCart, currentLang }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(product?.imageUrl || '');

  if (!product) return null;

  const images = [product.imageUrl, ...(product.additionalImages || [])];

  const t: any = {
    fr: {
      back: 'Retour Boutique',
      author: 'Artiste Officiel',
      delivery: 'Livraison 48h Conakry',
      secure: 'Paiement Garanti',
      return: 'Retours sous 7 jours',
      add: 'AJOUTER AU PANIER',
      desc: 'Séquence Narrative',
      stock: 'En Stock',
      few: 'DERNIÈRES PIÈCES !',
      trust: 'Soutenir le 9ème Art Guinéen',
      official: 'Produit Certifié FIBEG'
    },
    en: {
      back: 'Back to Shop',
      author: 'Official Artist',
      delivery: '48h Conakry Shipping',
      secure: 'Guaranteed Payment',
      return: '7 Days Return',
      add: 'ADD TO CART',
      desc: 'Narrative Sequence',
      stock: 'In Stock',
      few: 'LAST CHANCE!',
      trust: 'Support Guinean 9th Art',
      official: 'FIBEG Certified Product'
    },
    pl: {
      back: 'Yeeyirde',
      author: 'Naalanko Heeri',
      delivery: 'Jaawngol 48h Konaakiri',
      secure: 'Njoɓdi Heeri',
      return: 'Ruttingo heɓi',
      add: 'ƁEYDUDE E PANIER',
      desc: 'Sifaa Nate',
      stock: 'Woni keesu',
      few: 'KEESU GASII !',
      trust: 'Wallitondiral Nate Ginee',
      official: 'Kof FIBEG'
    }
  }[currentLang];

  return (
    <div className="pt-24 pb-20 bg-amber-50 dark:bg-fibeg-dark min-h-screen px-4 animate-in fade-in duration-700">
      <div className="max-w-7xl mx-auto">
        {/* Navigation retour */}
        <button 
          onClick={onBack}
          className="flex items-center gap-2 font-comic-header text-xl uppercase mb-12 hover:text-fibeg-red transition-colors group dark:text-white"
        >
          <ArrowLeft size={28} className="group-hover:-translate-x-2 transition-transform" /> {t.back}
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* ARTWORK DISPLAY (LEFT) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="border-[12px] border-black bg-white aspect-square relative shadow-comic overflow-hidden dark:border-white group">
              <img 
                src={selectedImage} 
                className="w-full h-full object-contain p-8 group-hover:scale-105 transition-transform duration-700" 
                alt={product.name[currentLang]} 
              />
              {/* Promotional Sticker */}
              <div className="absolute top-6 right-6">
                 {product.stock <= 5 && product.stock > 0 && (
                   <div className="bg-fibeg-red text-white border-4 border-black px-6 py-3 font-comic-header text-2xl rotate-12 shadow-comic animate-pulse">
                     {t.few}
                   </div>
                 )}
                 {product.category === 'Exclusivité FIBEG' && (
                    <div className="mt-4 bg-fibeg-yellow border-4 border-black px-4 py-2 font-comic-header text-lg rotate-[-5deg] shadow-comic flex items-center gap-2">
                       <Award size={20}/> {t.official}
                    </div>
                 )}
              </div>
            </div>

            {/* Thumbnail Gallery */}
            <div className="flex gap-4 overflow-x-auto pb-4 custom-scroll">
              {images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-24 h-24 border-4 transition-all flex-shrink-0 bg-white relative
                    ${selectedImage === img ? 'border-fibeg-red scale-110 shadow-md' : 'border-black opacity-40 hover:opacity-100'}`}
                >
                  <img src={img} className="w-full h-full object-contain p-2" alt="" />
                </button>
              ))}
            </div>
          </div>

          {/* PRODUCT INTEL (RIGHT) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white dark:bg-gray-800 border-8 border-black p-10 shadow-comic relative overflow-visible">
               {/* Author Comic Bubble */}
               <div className="absolute -top-10 -right-4 bg-black text-white border-4 border-fibeg-yellow px-6 py-2 font-comic-header text-xl rotate-3 shadow-comic z-10">
                  {t.author} : {product.author}
               </div>

               <div className="mb-8">
                 <span className="bg-fibeg-red text-white px-3 py-1 font-comic-header text-sm uppercase mb-4 inline-block border-2 border-black">{product.category}</span>
                 <h1 className="text-5xl md:text-7xl font-comic-header uppercase leading-none mb-4 dark:text-white group-hover:text-fibeg-red transition-colors">
                   {product.name[currentLang]}
                 </h1>
                 
                 <div className="flex items-center gap-4 mb-8">
                    <div className="flex text-fibeg-yellow">
                       <Star size={24} fill="currentColor"/><Star size={24} fill="currentColor"/><Star size={24} fill="currentColor"/><Star size={24} fill="currentColor"/><Star size={24} fill="currentColor"/>
                    </div>
                    <span className="text-sm font-bold uppercase text-gray-400 tracking-widest">{product.stock} {t.stock}</span>
                 </div>
               </div>

               <div className="flex items-center gap-6 mb-12 bg-gray-50 dark:bg-gray-900 p-6 border-4 border-dashed border-black/10">
                  <span className="text-6xl font-comic-header text-fibeg-red">{(product.price || 0).toLocaleString()} <span className="text-2xl">GNF</span></span>
                  {product.oldPrice && (
                    <span className="text-3xl line-through text-gray-400 font-comic-header">{(product.oldPrice || 0).toLocaleString()}</span>
                  )}
               </div>

               <div className="mb-12">
                  <h4 className="font-comic-header text-2xl uppercase mb-4 flex items-center gap-2 dark:text-white">
                     <Info size={24} className="text-fibeg-yellow"/> {t.desc}
                  </h4>
                  <p className="font-comic-body text-2xl leading-relaxed dark:text-gray-300 italic text-gray-700">
                     "{product.longDescription?.[currentLang] || product.description[currentLang]}"
                  </p>
               </div>

               {/* QUANTITY & ADD TO CART */}
               <div className="space-y-6">
                  <div className="flex flex-wrap items-center gap-6">
                    <div className="flex items-center border-8 border-black bg-gray-100 overflow-hidden shadow-sm">
                      <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="p-4 hover:bg-fibeg-red hover:text-white transition-colors"><Minus size={24}/></button>
                      <span className="w-16 text-center font-comic-header text-3xl">{quantity}</span>
                      <button onClick={() => setQuantity(q => q + 1)} className="p-4 hover:bg-fibeg-red hover:text-white transition-colors"><Plus size={24}/></button>
                    </div>

                    <button 
                      onClick={() => onAddToCart(product, quantity)}
                      disabled={product.stock === 0}
                      className="flex-grow bg-fibeg-yellow border-[8px] border-black py-6 px-10 font-comic-header text-4xl uppercase shadow-comic hover:bg-fibeg-orange hover:-translate-y-2 active:translate-y-0 transition-all flex items-center justify-center gap-6 group"
                    >
                      <ShoppingCart size={36} className="group-hover:rotate-12 transition-transform" /> 
                      {t.add}
                    </button>
                  </div>
                  
                  <div className="pt-6 border-t-2 border-black/10 flex justify-center">
                    <button className="flex items-center gap-2 font-comic-header text-gray-400 hover:text-fibeg-red transition-colors uppercase">
                       <Share2 size={20}/> Partager cette oeuvre
                    </button>
                  </div>
               </div>
            </div>

            {/* TRUST MARKERS - SPEECH BUBBLE STYLE */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               {[
                 { icon: <Truck size={24}/>, label: t.delivery, color: 'fibeg-yellow' },
                 { icon: <ShieldCheck size={24}/>, label: t.secure, color: 'fibeg-orange' },
                 { icon: <RefreshCw size={24}/>, label: t.return, color: 'fibeg-red' },
               ].map((item, i) => (
                 <div key={i} className={`relative p-4 border-4 border-black shadow-comic text-center bg-white dark:bg-gray-800 rotate-${i%2 === 0 ? '1' : '-1'}`}>
                    <div className={`text-${item.color} flex justify-center mb-2`}>{item.icon}</div>
                    <span className="font-comic-header text-[10px] uppercase dark:text-white leading-tight block">{item.label}</span>
                 </div>
               ))}
            </div>

            {/* INSTITUTIONAL MESSAGE */}
            <div className="bg-black text-white border-4 border-black p-6 shadow-comic flex items-center gap-6">
               <Heart className="text-fibeg-red animate-pulse" fill="currentColor" size={40} />
               <p className="font-comic-header text-xl uppercase tracking-widest">{t.trust}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
