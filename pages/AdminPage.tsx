
import React, { useState, useMemo } from 'react';
import SectionTitle from '../components/SectionTitle';
import { 
  PlusCircle, Edit3, Trash2, X, Save, ShoppingBag, Users, ImageIcon, 
  BarChart3, Package, Clock, Globe, Newspaper, Tags, HelpCircle, 
  TrendingUp, Activity, MousePointer2, Award, Settings, ShieldAlert,
  Download, Eye, CheckCircle, AlertCircle, Layers
} from 'lucide-react';
import { 
  Member, ShopItem, GalleryItem, Order, BlogPost, BlogAuthor, 
  GalleryCategory, FAQItem, FAQCategoryType, ContestEntry, AnalyticsData 
} from '../types';

interface AdminPageProps {
  dashboardTab: 'dashboard' | 'members' | 'shop' | 'gallery' | 'orders' | 'blog' | 'gallery-cats' | 'faq' | 'contest';
  setDashboardTab: (tab: any) => void;
  members: Member[];
  shopItems: ShopItem[];
  gallery: GalleryItem[];
  galleryCategories: GalleryCategory[];
  orders: Order[];
  blogPosts: BlogPost[];
  blogAuthors: BlogAuthor[];
  faqItems: FAQItem[];
  contestEntries: ContestEntry[];
  analytics: AnalyticsData;
  onStartEdit: (item?: any) => void;
  onDeleteItem: (id: string) => void;
  onUpdateOrderStatus: (id: string, status: Order['status']) => void;
  onUpdateContestStatus: (id: string, status: ContestEntry['status']) => void;
  showModal: boolean;
  setShowModal: (show: boolean) => void;
  editingItem: any;
  setEditingItem: (item: any) => void;
  onSaveItem: (e: React.FormEvent) => void;
}

const AdminPage: React.FC<AdminPageProps> = ({
  dashboardTab, setDashboardTab, members, shopItems, gallery, galleryCategories, 
  orders, blogPosts, blogAuthors, faqItems, contestEntries, analytics,
  onStartEdit, onDeleteItem, onUpdateOrderStatus, onUpdateContestStatus,
  showModal, setShowModal, editingItem, setEditingItem, onSaveItem
}) => {
  
  const [activeLangTab, setActiveLangTab] = useState<'fr' | 'en' | 'pl'>('fr');

  const totalSales = orders?.filter(o => o.status === 'delivered').reduce((acc, o) => acc + (o.total || 0), 0) || 0;
  const pendingOrders = orders?.filter(o => o.status === 'pending').length || 0;

  // Tabs Configuration
  const navItems = [
    { id: 'dashboard', label: 'Pilotage', icon: <BarChart3 size={18}/>, color: 'fibeg-red' },
    { id: 'orders', label: 'Commandes', icon: <Package size={18}/>, color: 'fibeg-orange' },
    { id: 'blog', label: 'Journal', icon: <Newspaper size={18}/>, color: 'indigo-500' },
    { id: 'contest', label: 'Concours', icon: <Award size={18}/>, color: 'green-500' },
    { id: 'gallery', label: 'Musée', icon: <ImageIcon size={18}/>, color: 'blue-500' },
    { id: 'shop', label: 'Boutique', icon: <ShoppingBag size={18}/>, color: 'fibeg-yellow' },
    { id: 'faq', label: 'FAQ', icon: <HelpCircle size={18}/>, color: 'purple-500' },
    { id: 'members', label: 'Staff', icon: <Users size={18}/>, color: 'pink-500' },
  ];

  const LangTabs = () => (
    <div className="flex gap-2 mb-4 bg-gray-200 dark:bg-gray-700 p-1 rounded-lg w-fit">
      {(['fr', 'en', 'pl'] as const).map(l => (
        <button
          key={l}
          type="button"
          onClick={() => setActiveLangTab(l)}
          className={`px-4 py-1 rounded-md font-bold uppercase text-xs transition-all ${activeLangTab === l ? 'bg-white dark:bg-gray-900 text-black dark:text-white shadow-sm' : 'text-gray-500'}`}
        >
          {l === 'fr' ? 'Français' : l === 'en' ? 'English' : 'Pulaar'}
        </button>
      ))}
    </div>
  );

  return (
    <div className="pt-24 pb-12 bg-white dark:bg-fibeg-dark min-h-screen transition-colors">
      <SectionTitle title="FIBEG Command Center" subtitle="Administration Stratégique" color="red" />
      
      <div className="max-w-[1600px] mx-auto px-4 lg:flex gap-8">
        
        {/* Sidebar Navigation */}
        <aside className="lg:w-64 flex-shrink-0 mb-8 lg:mb-0">
          <div className="bg-gray-50 dark:bg-gray-800 border-4 border-black p-4 shadow-comic sticky top-28">
            <h3 className="font-comic-header text-xl uppercase mb-6 border-b-2 border-black pb-2 dark:text-white">Gouvernance</h3>
            <nav className="space-y-2">
              {navItems.map(item => (
                <button 
                  key={item.id} 
                  onClick={() => setDashboardTab(item.id as any)} 
                  className={`w-full flex items-center gap-3 px-4 py-3 font-comic-header text-lg uppercase transition-all border-4 border-transparent
                    ${dashboardTab === item.id ? 'bg-black text-white translate-x-2' : 'hover:bg-gray-200 dark:hover:bg-gray-700 dark:text-gray-300'}`}
                >
                  {item.icon} {item.label}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-grow">
          {dashboardTab === 'dashboard' && (
            <div className="space-y-8 animate-in fade-in duration-500">
              {/* Stat Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: 'Visiteurs Uniques', value: analytics.visitors.toLocaleString(), icon: <Users/>, trend: '+12%', color: 'blue-500' },
                  { label: 'Chiffre d\'Affaires', value: totalSales.toLocaleString() + ' GNF', icon: <TrendingUp/>, trend: '+8%', color: 'green-500' },
                  { label: 'Inscriptions Concours', value: analytics.contestEntries, icon: <Award/>, trend: '+25%', color: 'fibeg-red' },
                  { label: 'Ventes Shop', value: shopItems.reduce((acc, i) => acc + i.stock, 0), icon: <ShoppingBag/>, trend: 'Stock total', color: 'fibeg-yellow' },
                ].map((stat, i) => (
                  <div key={i} className="bg-white dark:bg-gray-800 border-4 border-black p-6 shadow-comic relative overflow-hidden">
                    <div className="flex justify-between items-start mb-4">
                       <div className="p-3 bg-gray-50 dark:bg-gray-700 border-2 border-black">{stat.icon}</div>
                       <span className="text-green-500 font-bold text-xs bg-green-50 px-2 py-1 border border-green-500">{stat.trend}</span>
                    </div>
                    <p className="text-[10px] font-bold uppercase text-gray-400 mb-1">{stat.label}</p>
                    <h4 className="font-comic-header text-3xl dark:text-white leading-none">{stat.value}</h4>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CMS Content Lists */}
          {dashboardTab !== 'dashboard' && (
            <div className="bg-gray-50 dark:bg-gray-800 border-4 border-black p-6 shadow-comic animate-in slide-in-from-right duration-500">
               <div className="flex justify-between items-center mb-8">
                  <h2 className="font-comic-header text-3xl uppercase dark:text-white flex items-center gap-3">
                    {navItems.find(n => n.id === dashboardTab)?.icon}
                    Gestion {navItems.find(n => n.id === dashboardTab)?.label}
                  </h2>
                  {['members', 'shop', 'gallery', 'blog', 'faq'].includes(dashboardTab) && (
                    <button onClick={() => onStartEdit()} className="bg-green-500 text-white border-4 border-black px-6 py-2 font-comic-header text-xl flex items-center gap-2 shadow-comic hover:-translate-y-1 transition-transform">
                      <PlusCircle size={20}/> AJOUTER
                    </button>
                  )}
               </div>

               <div className="space-y-4">
                  {dashboardTab === 'shop' && shopItems?.map(item => (
                    <div key={item.id} className="bg-white dark:bg-gray-900 border-4 border-black p-4 flex items-center gap-6 shadow-comic">
                       <img src={item.imageUrl} className="w-16 h-16 object-contain border-2 border-black" alt="" />
                       <div className="flex-grow">
                          <h4 className="font-comic-header text-xl dark:text-white leading-none mb-1 uppercase line-clamp-1">{item.name.fr}</h4>
                          <p className="text-[10px] font-bold text-gray-400 uppercase">
                            {item.category} — {item.price.toLocaleString()} GNF — Stock: {item.stock}
                          </p>
                       </div>
                       <div className="flex gap-2">
                          <button onClick={() => onStartEdit(item)} className="p-2 bg-blue-50 text-blue-600 border-2 border-black"><Edit3 size={18}/></button>
                          <button onClick={() => onDeleteItem(item.id)} className="p-2 bg-red-50 text-red-600 border-2 border-black"><Trash2 size={18}/></button>
                       </div>
                    </div>
                  ))}

                  {/* Other tabs lists follow same pattern... */}
                  {dashboardTab === 'orders' && orders?.map(order => (
                    <div key={order.id} className="bg-white dark:bg-gray-900 border-4 border-black p-4 flex flex-col md:flex-row items-center gap-6 shadow-comic">
                       <div className="w-32 flex-shrink-0">
                          <p className="text-xs font-bold text-gray-400">REF: {order.id.slice(-5).toUpperCase()}</p>
                          <span className={`text-[10px] font-bold uppercase px-2 py-0.5 border-2 border-black ${order.status === 'shipped' ? 'bg-blue-100' : order.status === 'delivered' ? 'bg-green-100' : 'bg-yellow-100'}`}>
                            {order.status}
                          </span>
                       </div>
                       <div className="flex-grow">
                          <h4 className="font-comic-header text-xl dark:text-white leading-none mb-1">{order.customerName}</h4>
                          <p className="text-[10px] text-gray-500 uppercase">{(order.total || 0).toLocaleString()} GNF — {order.items?.length || 0} articles</p>
                       </div>
                       <div className="flex items-center gap-4">
                          <select 
                            className="border-2 border-black p-1 text-xs uppercase font-bold" 
                            value={order.status} 
                            onChange={(e) => onUpdateOrderStatus(order.id, e.target.value as any)}
                          >
                             <option value="pending">Attente</option>
                             <option value="processing">Prépa</option>
                             <option value="shipped">Expédié</option>
                             <option value="delivered">Livré</option>
                          </select>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          )}
        </main>
      </div>

      {/* GLOBAL MODAL */}
      {showModal && editingItem && (
        <div className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm overflow-y-auto">
          <form onSubmit={onSaveItem} className="bg-white dark:bg-gray-900 border-8 border-black p-6 md:p-10 w-full max-w-4xl shadow-comic relative my-8">
            <button type="button" onClick={() => setShowModal(false)} className="absolute -top-6 -right-6 bg-red-600 text-white border-4 border-black p-3 hover:scale-110 shadow-comic transition-transform"><X size={28}/></button>
            
            <div className="flex justify-between items-center mb-10 border-b-4 border-black pb-4 dark:border-white">
               <h2 className="font-comic-header text-4xl md:text-5xl uppercase dark:text-white">Modifier {dashboardTab}</h2>
            </div>
            
            <LangTabs />

            <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-4 custom-scroll">
              {/* SHOP FORM */}
              {dashboardTab === 'shop' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-xs font-bold uppercase dark:text-gray-400">Nom de l'article ({activeLangTab})</label>
                       <input required className="w-full border-4 border-black p-4 font-comic-body text-lg dark:bg-gray-800 dark:text-white" value={editingItem.name?.[activeLangTab] || ''} onChange={e => setEditingItem({...editingItem, name: {...editingItem.name, [activeLangTab]: e.target.value}})} />
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-bold uppercase dark:text-gray-400">Catégorie</label>
                       <select 
                        className="w-full border-4 border-black p-4 font-comic-body text-lg dark:bg-gray-800 dark:text-white"
                        value={editingItem.category}
                        onChange={e => setEditingItem({...editingItem, category: e.target.value as any})}
                       >
                          <option value="Bande Dessinée">Bande Dessinée</option>
                          <option value="Dessin de Presse">Dessin de Presse</option>
                          <option value="Graphisme">Graphisme</option>
                          <option value="Exclusivité FIBEG">Exclusivité FIBEG</option>
                       </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                       <label className="text-xs font-bold uppercase dark:text-gray-400">Artiste / Auteur</label>
                       <input required className="w-full border-4 border-black p-4 font-comic-body text-lg dark:bg-gray-800 dark:text-white" value={editingItem.author || ''} onChange={e => setEditingItem({...editingItem, author: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-bold uppercase dark:text-gray-400">Prix (GNF)</label>
                       <input required type="number" className="w-full border-4 border-black p-4 font-comic-body text-lg dark:bg-gray-800 dark:text-white" value={editingItem.price || 0} onChange={e => setEditingItem({...editingItem, price: parseInt(e.target.value)})} />
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-bold uppercase dark:text-gray-400">Stock Initial</label>
                       <input required type="number" className="w-full border-4 border-black p-4 font-comic-body text-lg dark:bg-gray-800 dark:text-white" value={editingItem.stock || 0} onChange={e => setEditingItem({...editingItem, stock: parseInt(e.target.value)})} />
                    </div>
                  </div>

                  <div className="space-y-2">
                     <label className="text-xs font-bold uppercase dark:text-gray-400">Résumé Court ({activeLangTab})</label>
                     <textarea 
                      required 
                      className="w-full border-4 border-black p-4 font-comic-body text-lg h-24 dark:bg-gray-800 dark:text-white" 
                      value={editingItem.description?.[activeLangTab] || ''} 
                      onChange={e => setEditingItem({...editingItem, description: {...editingItem.description, [activeLangTab]: e.target.value}})} 
                     />
                  </div>

                  <div className="space-y-2">
                     <label className="text-xs font-bold uppercase dark:text-gray-400">Description Complète ({activeLangTab})</label>
                     <textarea 
                      required 
                      className="w-full border-4 border-black p-4 font-comic-body text-lg h-48 dark:bg-gray-800 dark:text-white" 
                      value={editingItem.longDescription?.[activeLangTab] || ''} 
                      onChange={e => setEditingItem({...editingItem, longDescription: {...editingItem.longDescription, [activeLangTab]: e.target.value}})} 
                     />
                  </div>

                  <div className="space-y-2">
                     <label className="text-xs font-bold uppercase dark:text-gray-400">URL Image Haute Définition</label>
                     <input required className="w-full border-4 border-black p-4 font-comic-body text-lg dark:bg-gray-800 dark:text-white" placeholder="https://..." value={editingItem.imageUrl || ''} onChange={e => setEditingItem({...editingItem, imageUrl: e.target.value})} />
                  </div>
                </div>
              )}

              {/* Other forms follow same logic... */}
            </div>

            <div className="mt-12">
              <button type="submit" className="w-full bg-fibeg-yellow border-[6px] border-black font-comic-header text-3xl py-4 shadow-comic hover:-translate-y-1 transition-transform flex items-center justify-center gap-3">
                <Save size={28}/> ENREGISTRER SUR L'ÉTALAGE
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
