
import React, { useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import ComicCard from '../components/ComicCard';
import { CartItem } from '../types';
import { ArrowRight, ArrowLeft, Truck, CreditCard, User, CheckCircle2 } from 'lucide-react';

interface CheckoutPageProps {
  cart: CartItem[];
  onFinish: (orderData: any) => void;
  onBack: () => void;
  currentLang: 'fr' | 'en' | 'pl';
}

const CheckoutPage: React.FC<CheckoutPageProps> = ({ cart, onFinish, onBack, currentLang }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: 'Conakry',
    paymentMethod: 'cash'
  });

  const total = cart?.reduce((acc, item) => acc + ((item.price || 0) * (item.quantity || 0)), 0) || 0;
  const shipping = formData.city === 'Conakry' ? 25000 : 75000;

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFinish({ ...formData, items: cart, total: total + shipping, id: Math.random().toString(36).substr(2, 9) });
    setStep(4);
  };

  return (
    <div className="pt-24 pb-20 bg-amber-50 dark:bg-fibeg-dark min-h-screen px-4">
      <div className="max-w-4xl mx-auto">
        <SectionTitle title="Finaliser" subtitle="Votre commande d'Art" color="red" />

        {/* Barre de progression */}
        <div className="flex justify-between mb-12 relative px-4">
           <div className="absolute top-1/2 left-0 w-full h-1 bg-black -translate-y-1/2 -z-10" />
           {[1, 2, 3].map(i => (
             <div key={i} className={`w-12 h-12 border-4 border-black flex items-center justify-center font-comic-header text-xl shadow-sm transition-all
               ${step >= i ? 'bg-fibeg-yellow scale-110' : 'bg-white text-gray-400'}`}>
                {i === 1 ? <User size={20}/> : i === 2 ? <Truck size={20}/> : <CreditCard size={20}/>}
             </div>
           ))}
        </div>

        {step < 4 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
              <ComicCard className="p-8 dark:bg-gray-800 dark:border-white">
                {step === 1 && (
                  <div className="space-y-4">
                    <h3 className="font-comic-header text-2xl uppercase mb-6 flex items-center gap-2 dark:text-white"><User className="text-fibeg-red"/> Vos Informations</h3>
                    <input required className="w-full border-4 border-black p-4 font-comic-body dark:bg-gray-700 dark:text-white" placeholder="Nom Complet" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                    <input required type="email" className="w-full border-4 border-black p-4 font-comic-body dark:bg-gray-700 dark:text-white" placeholder="Email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                    <input required type="tel" className="w-full border-4 border-black p-4 font-comic-body dark:bg-gray-700 dark:text-white" placeholder="Numéro de Téléphone" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <h3 className="font-comic-header text-2xl uppercase mb-6 flex items-center gap-2 dark:text-white"><Truck className="text-fibeg-red"/> Livraison</h3>
                    <textarea required className="w-full border-4 border-black p-4 font-comic-body h-32 dark:bg-gray-700 dark:text-white" placeholder="Adresse complète (Quartier, Rue, Porte...)" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
                    <select className="w-full border-4 border-black p-4 font-comic-body dark:bg-gray-700 dark:text-white" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})}>
                       <option value="Conakry">Conakry (+25k GNF)</option>
                       <option value="Province">Province (+75k GNF)</option>
                    </select>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-6">
                    <h3 className="font-comic-header text-2xl uppercase mb-6 flex items-center gap-2 dark:text-white"><CreditCard className="text-fibeg-red"/> Paiement</h3>
                    <div className="grid gap-4">
                       <label className={`flex items-center gap-4 p-4 border-4 border-black cursor-pointer transition-all ${formData.paymentMethod === 'cash' ? 'bg-fibeg-yellow shadow-comic' : 'bg-white'}`}>
                          <input type="radio" name="payment" className="hidden" onChange={() => setFormData({...formData, paymentMethod: 'cash'})} checked={formData.paymentMethod === 'cash'} />
                          <Truck size={24}/> <span className="font-comic-header text-lg uppercase">Paiement à la livraison</span>
                       </label>
                       <label className={`flex items-center gap-4 p-4 border-4 border-black cursor-pointer transition-all ${formData.paymentMethod === 'orange' ? 'bg-fibeg-yellow shadow-comic' : 'bg-white'}`}>
                          <input type="radio" name="payment" className="hidden" onChange={() => setFormData({...formData, paymentMethod: 'orange'})} checked={formData.paymentMethod === 'orange'} />
                          <CreditCard size={24}/> <span className="font-comic-header text-lg uppercase">Mobile Money (Orange/Moov)</span>
                       </label>
                    </div>
                  </div>
                )}

                <div className="flex justify-between mt-12">
                   {step > 1 ? (
                     <button type="button" onClick={prevStep} className="flex items-center gap-2 font-comic-header text-xl uppercase py-2 px-4 hover:bg-gray-100"><ArrowLeft size={20}/> Retour</button>
                   ) : <div/>}
                   
                   {step < 3 ? (
                     <button type="button" onClick={nextStep} className="bg-fibeg-red text-white border-4 border-black py-3 px-8 font-comic-header text-xl uppercase shadow-comic hover:-translate-y-1 transition-all flex items-center gap-2">Continuer <ArrowRight size={20}/></button>
                   ) : (
                     <button type="submit" className="bg-green-500 text-white border-4 border-black py-4 px-12 font-comic-header text-2xl uppercase shadow-comic hover:-translate-y-1 transition-all">Confirmer la Commande</button>
                   )}
                </div>
              </ComicCard>
            </form>

            {/* Récapitulatif à droite */}
            <div className="space-y-4">
               <ComicCard className="p-6 sticky top-28 dark:bg-gray-800 dark:border-white">
                  <h4 className="font-comic-header text-xl uppercase mb-4 border-b-2 border-black dark:border-white pb-2">Récapitulatif</h4>
                  <div className="space-y-3 mb-6 max-h-60 overflow-y-auto pr-2 custom-scroll">
                     {cart?.map(item => (
                       <div key={item.id} className="flex justify-between text-sm font-comic-body">
                          {/* Fix: Access the language-specific version of item.name */}
                          <span className="dark:text-white">{(item.quantity || 0)}x {item.name[currentLang]}</span>
                          <span className="font-bold">{((item.price || 0) * (item.quantity || 0)).toLocaleString()}</span>
                       </div>
                     ))}
                  </div>
                  <div className="space-y-2 border-t-2 border-dashed border-gray-200 dark:border-gray-600 pt-4">
                     <div className="flex justify-between text-sm">
                        <span className="text-gray-500 uppercase">Sous-total</span>
                        <span className="font-bold dark:text-white">{(total || 0).toLocaleString()} GNF</span>
                     </div>
                     <div className="flex justify-between text-sm">
                        <span className="text-gray-500 uppercase">Livraison</span>
                        <span className="font-bold dark:text-white">{(shipping || 0).toLocaleString()} GNF</span>
                     </div>
                     <div className="flex justify-between text-2xl font-comic-header text-fibeg-red pt-4 border-t-2 border-black dark:border-white">
                        <span>TOTAL</span>
                        <span>{((total || 0) + (shipping || 0)).toLocaleString()} GNF</span>
                     </div>
                  </div>
               </ComicCard>
            </div>
          </div>
        ) : (
          /* Confirmation finale */
          <div className="text-center py-20 px-8 bg-white dark:bg-gray-800 border-8 border-black shadow-comic animate-in zoom-in-95 duration-500">
             <div className="w-24 h-24 bg-green-500 border-4 border-black text-white flex items-center justify-center rounded-full mx-auto mb-8 shadow-comic">
                <CheckCircle2 size={48} />
             </div>
             <h2 className="text-5xl font-comic-header uppercase mb-4 dark:text-white tracking-widest">Walahi ! C'est Validé !</h2>
             <p className="font-comic-body text-2xl mb-8 dark:text-gray-300">Votre commande d'art est en route pour vous. Merci de soutenir le 9ème art en Guinée !</p>
             <button 
              onClick={onBack}
              className="bg-fibeg-yellow border-4 border-black py-4 px-12 font-comic-header text-2xl uppercase shadow-comic hover:-translate-y-1 transition-all"
             >
               Retour à l'accueil
             </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutPage;
