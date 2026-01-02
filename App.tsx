
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import MembersPage from './pages/MembersPage';
import ShopPage from './pages/ShopPage';
import ProductPage from './pages/ProductPage';
import CheckoutPage from './pages/CheckoutPage';
import GalleryPage from './pages/GalleryPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import FAQPage from './pages/FAQPage';
import AdminPage from './pages/AdminPage';
import ComicCard from './components/ComicCard';
import SectionTitle from './components/SectionTitle';

import { ShopItem, Member, GalleryItem, Order, CartItem, BlogPost, BlogAuthor, GalleryCategory, FAQItem, ContestEntry, AnalyticsData } from './types';
import { ShoppingCart, X, Trash2, Star, Plus, Minus, CreditCard } from 'lucide-react';
import { IMAGES } from "./data/images";

function App() {
  const [view, setView] = useState<'home' | 'gallery' | 'blog' | 'blog-post' | 'dashboard' | 'shop' | 'product' | 'checkout' | 'timeline' | 'faq' | 'members'>('home');
  const [lang, setLang] = useState<'fr' | 'en' | 'pl'>('fr');
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('fibeg_theme') === 'dark');

  // --- DATA STATES ---
  const [members, setMembers] = useState<Member[]>(() => JSON.parse(localStorage.getItem('fibeg_members') || '[]'));
  const [shopItems, setShopItems] = useState<ShopItem[]>(() => JSON.parse(localStorage.getItem('fibeg_shop') || '[]'));
  const [gallery, setGallery] = useState<GalleryItem[]>(() => JSON.parse(localStorage.getItem('fibeg_gallery') || '[]'));
  const [galleryCategories, setGalleryCategories] = useState<GalleryCategory[]>(() => JSON.parse(localStorage.getItem('fibeg_gallery_cats') || '[]'));
  const [orders, setOrders] = useState<Order[]>(() => JSON.parse(localStorage.getItem('fibeg_orders') || '[]'));
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(() => JSON.parse(localStorage.getItem('fibeg_blog_posts') || '[]'));
  const [blogAuthors, setBlogAuthors] = useState<BlogAuthor[]>(() => JSON.parse(localStorage.getItem('fibeg_blog_authors') || '[]'));
  const [faqItems, setFaqItems] = useState<FAQItem[]>(() => JSON.parse(localStorage.getItem('fibeg_faq_items') || '[]'));
  const [contestEntries, setContestEntries] = useState<ContestEntry[]>(() => JSON.parse(localStorage.getItem('fibeg_contest') || '[]'));
  
  // Analytics Mock
  const [analytics, setAnalytics] = useState<AnalyticsData>({
    visitors: 12450,
    pageViews: 45890,
    ordersCount: orders.length,
    contestEntries: contestEntries.length,
    popularPages: [
      { name: 'Accueil', views: 25000 },
      { name: 'Concours 2025', views: 12000 },
      { name: 'Boutique', views: 8000 },
      { name: 'Galerie Géeante', views: 6000 },
      { name: 'Blog', views: 4000 }
    ],
    salesByDay: [
      { day: 'Lun', amount: 500000 },
      { day: 'Mar', amount: 800000 },
      { day: 'Mer', amount: 1200000 },
      { day: 'Jeu', amount: 900000 },
      { day: 'Ven', amount: 2500000 },
      { day: 'Sam', amount: 3500000 },
      { day: 'Dim', amount: 2000000 }
    ]
  });

  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<ShopItem | null>(null);
  const [cart, setCart] = useState<CartItem[]>(() => JSON.parse(localStorage.getItem('fibeg_cart') || '[]'));
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  const [dashboardTab, setDashboardTab] = useState<'dashboard' | 'members' | 'shop' | 'gallery' | 'orders' | 'blog' | 'gallery-cats' | 'faq' | 'contest'>('dashboard');
  const [editingItem, setEditingItem] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);

  // --- SCROLL TRACKING ---
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- INITIALIZATION ---
  useEffect(() => {
    // FAQ INITIALIZATION
    if (faqItems.length === 0) {
      setFaqItems([
        { 
          id: 'f1', category: 'général', popular: true,
          question: { fr: "Qu'est-ce que le FIBEG ?", en: "What is FIBEG?", pl: "Ko woni FIBEG?" }, 
          answer: { 
            fr: "Le FIBEG est le Festival International de la Bande Dessinée de Guinée, un événement annuel majeur célébrant le 9ème art, le dessin de presse et le graphisme africain.", 
            en: "FIBEG is the International Comics Festival of Guinea, a major annual event celebrating comics, editorial cartoons, and African graphic design.", 
            pl: "FIBEG ko fedde mawningol nate e nder leydi Ginee hitaande kala, mawningol pinal e naalankaaku Afrik." 
          }
        },
        { 
          id: 'f2', category: 'général', popular: true,
          question: { fr: "Le festival est-il gratuit ?", en: "Is the festival free?", pl: "Fedde nden ko meere?" }, 
          answer: { 
            fr: "Oui, l'accès au site principal et aux expositions est entièrement gratuit pour tous. Certains ateliers spécialisés peuvent nécessiter une inscription préalable.", 
            en: "Yes, access to the main site and exhibitions is completely free for everyone. Some specialized workshops might require prior registration.", 
            pl: "Eey, naatugol kof ko meere wonande yimɓe kof. Gollirɗe nate ɗen kof ko meere kadi." 
          }
        }
      ]);
    }

    // MEMBERS INITIALIZATION
    if (members.length === 0) {
      setMembers([
        {
          id: 'm1',
          name: 'Nana Diaby',
          rank: 'commissaire',
          role: { fr: 'Commissaire Générale', en: 'General Commissioner', pl: 'Kommiseer Mawɗo' },
          bio: { 
            fr: 'Architecte culturelle et passionnée du 9ème art, elle porte la vision du FIBEG pour faire de la Guinée un carrefour mondial de la BD.', 
            en: 'Cultural architect and 9th art enthusiast, she carries FIBEG\'s vision to make Guinea a global comics hub.', 
            pl: 'Naalanko mawningo nate e nder Ginee, ko kanko ardii ndee gollal pinal.' 
          },
          imageUrl: IMAGES.NANA
        }
      ]);
    }

    // SHOP INITIALIZATION
    if (shopItems.length === 0) {
      setShopItems([
        {
          id: 's1',
          name: { fr: 'Album Officiel FIBEG 2024', en: 'Official FIBEG 2024 Album', pl: 'Keesu FIBEG 2024' },
          author: 'Collectif d\'Artistes Guinéens',
          price: 150000,
          oldPrice: 180000,
          description: { fr: 'L\'intégrale des planches exposées lors du dernier festival.', en: 'Complete plates exhibited during the last festival.', pl: 'Nate mawningol fedde nden kof.' },
          longDescription: { fr: 'Une pièce de collection regroupant plus de 50 artistes guinéens et internationaux. Impression haute fidélité sur papier d\'art.', en: 'A collector\'s item featuring over 50 Guinean and international artists. High-fidelity print on art paper.', pl: 'Nate heeri wonande naalankooɓe mawningol 50.' },
          imageUrl: IMAGES.GALLERY[0],
          category: 'Bande Dessinée',
          dateAdded: new Date().toISOString(),
          stock: 25,
          featured: true
        },
        {
          id: 's2',
          name: { fr: 'Affiche Collector Simandou', en: 'Simandou Collector Poster', pl: 'Nate Heeri Simandou' },
          author: 'Moussa Sylla',
          price: 75000,
          description: { fr: 'La vision futuriste de la Guinée en grand format.', en: 'The futuristic vision of Guinea in large format.', pl: 'Gi\'annde Konaakiri jaango.' },
          longDescription: { fr: 'Affiche A2 numérotée et signée par l\'auteur. Représente l\'espoir et le développement à travers le 9ème art.', en: 'A2 poster numbered and signed by the author. Represents hope and development through the 9th art.', pl: 'Nate mawningol jaango e nder nate.' },
          imageUrl: IMAGES.GALLERY[1],
          category: 'Exclusivité FIBEG',
          dateAdded: new Date().toISOString(),
          stock: 5,
          featured: true
        }
      ]);
    }

    // GALLERY INITIALIZATION
    if (galleryCategories.length === 0) {
      setGalleryCategories([
        { 
          id: 'cat-art', 
          name: { fr: 'Œuvres & Créations', en: 'Artworks & Creations', pl: 'Nate e Golluɗe' }, 
          description: { fr: 'Le cœur artistique du festival.', en: 'The artistic heart of the festival.', pl: 'Ko ɗoo nate woni.' }, 
          coverUrl: IMAGES.GALLERY[0] 
        }
      ]);
    }

    if (gallery.length === 0) {
      setGallery([
        {
          id: 'g1',
          url: IMAGES.GALLERY[0],
          title: { fr: 'Vision de Conakry 2040', en: 'Conakry Vision 2040', pl: 'Konaakiri 2040' },
          author: 'Moussa Sylla',
          year: '2024',
          description: { fr: 'Une planche futuriste.', en: 'A futuristic plate.', pl: 'Nate Konaakiri jaango.' },
          categoryId: 'cat-art',
          type: 'artwork',
          tags: ['Futurisme', 'Urbanisme']
        }
      ]);
    }

    if (blogAuthors.length === 0) {
      setBlogAuthors([
        { id: 'a1', name: 'Alpha Oumar Diallo', role: 'Rédacteur en Chef', bio: 'Journaliste culturel.', avatar: IMAGES.GAUTHIER }
      ]);
    }
  }, []);

  // --- PERSISTENCE ---
  useEffect(() => {
    localStorage.setItem('fibeg_faq_items', JSON.stringify(faqItems));
    localStorage.setItem('fibeg_gallery_cats', JSON.stringify(galleryCategories));
    localStorage.setItem('fibeg_gallery', JSON.stringify(gallery));
    localStorage.setItem('fibeg_blog_posts', JSON.stringify(blogPosts));
    localStorage.setItem('fibeg_members', JSON.stringify(members));
    localStorage.setItem('fibeg_shop', JSON.stringify(shopItems));
    localStorage.setItem('fibeg_orders', JSON.stringify(orders));
    localStorage.setItem('fibeg_cart', JSON.stringify(cart));
    localStorage.setItem('fibeg_contest', JSON.stringify(contestEntries));
  }, [faqItems, galleryCategories, gallery, blogPosts, members, shopItems, orders, cart, contestEntries]);

  // --- ACTIONS ---
  const saveAdminItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (dashboardTab === 'faq') {
      if (editingItem.id) setFaqItems(faqItems.map(f => f.id === editingItem.id ? editingItem : f));
      else setFaqItems([...faqItems, { ...editingItem, id: Date.now().toString() }]);
    } else if (dashboardTab === 'blog') {
      if (editingItem.id) setBlogPosts(blogPosts.map(p => p.id === editingItem.id ? editingItem : p));
      else setBlogPosts([...blogPosts, { ...editingItem, id: Date.now().toString(), date: new Date().toISOString() }]);
    } else if (dashboardTab === 'shop') {
      if (editingItem.id) setShopItems(shopItems.map(s => s.id === editingItem.id ? editingItem : s));
      else setShopItems([...shopItems, { ...editingItem, id: Date.now().toString(), dateAdded: new Date().toISOString() }]);
    } else if (dashboardTab === 'members') {
      if (editingItem.id) setMembers(members.map(m => m.id === editingItem.id ? editingItem : m));
      else setMembers([...members, { ...editingItem, id: Date.now().toString() }]);
    } else if (dashboardTab === 'gallery') {
      if (editingItem.id) setGallery(gallery.map(g => g.id === editingItem.id ? editingItem : g));
      else setGallery([...gallery, { ...editingItem, id: Date.now().toString() }]);
    }
    setShowModal(false);
    setEditingItem(null);
  };

  const deleteAdminItem = (id: string) => {
    if (!confirm("Voulez-vous vraiment supprimer cet élément ?")) return;
    if (dashboardTab === 'faq') setFaqItems(faqItems.filter(f => f.id !== id));
    else if (dashboardTab === 'gallery') setGallery(gallery.filter(g => g.id !== id));
    else if (dashboardTab === 'blog') setBlogPosts(blogPosts.filter(p => p.id !== id));
    else if (dashboardTab === 'shop') setShopItems(shopItems.filter(s => s.id !== id));
    else if (dashboardTab === 'members') setMembers(members.filter(m => m.id !== id));
    else if (dashboardTab === 'contest') setContestEntries(contestEntries.filter(c => c.id !== id));
  };

  const addToCart = (item: ShopItem, quantity: number = 1) => {
    const exists = cart.find(i => i.id === item.id);
    if (exists) setCart(cart.map(i => i.id === item.id ? { ...i, quantity: i.quantity + quantity } : i));
    else setCart([...cart, { ...item, quantity }]);
    setIsCartOpen(true);
  };

  const cartTotal = cart?.reduce((acc, i) => acc + ((i.price || 0) * (i.quantity || 0)), 0) || 0;

  return (
    <div className={`min-h-screen font-comic-body transition-colors duration-300 ${isDarkMode ? 'dark bg-fibeg-dark' : 'bg-white'}`}>
      <Navbar 
        onViewChange={(v) => { setView(v); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
        currentView={view} currentLang={lang} onLangChange={setLang} isDarkMode={isDarkMode} toggleDarkMode={() => setIsDarkMode(!isDarkMode)}
      />
      
      <main>
        {view === 'home' && <HomePage onViewChange={setView} scrollY={scrollY} currentLang={lang} />}
        {view === 'members' && <MembersPage members={members} currentLang={lang} />}
        {view === 'gallery' && <GalleryPage gallery={gallery} categories={galleryCategories} currentLang={lang} />}
        {view === 'shop' && (
          <ShopPage shopItems={shopItems} onAddToCart={addToCart} onViewProduct={(p) => { setSelectedProduct(p); setView('product'); }} currentLang={lang} />
        )}
        {view === 'product' && selectedProduct && (
          <ProductPage product={selectedProduct} onBack={() => setView('shop')} onAddToCart={addToCart} currentLang={lang} />
        )}
        {view === 'checkout' && (
          <CheckoutPage cart={cart} onFinish={(d) => { setOrders([...orders, { ...d, status: 'pending', date: new Date().toISOString() }]); setCart([]); }} onBack={() => setView('shop')} currentLang={lang} />
        )}
        {view === 'blog' && (
          <BlogPage posts={blogPosts} authors={blogAuthors} currentLang={lang} onViewPost={(p) => { setSelectedPost(p); setView('blog-post'); }} />
        )}
        {view === 'blog-post' && selectedPost && (
          <BlogPostPage post={selectedPost} author={blogAuthors.find(a => a.id === selectedPost.authorId)!} onBack={() => setView('blog')} currentLang={lang} />
        )}
        {view === 'faq' && <FAQPage faqItems={faqItems} currentLang={lang} />}
        {view === 'dashboard' && (
          <AdminPage 
            dashboardTab={dashboardTab as any} setDashboardTab={setDashboardTab as any}
            members={members} shopItems={shopItems} gallery={gallery} galleryCategories={galleryCategories} 
            orders={orders} blogPosts={blogPosts} blogAuthors={blogAuthors} faqItems={faqItems}
            contestEntries={contestEntries} analytics={analytics}
            onStartEdit={(item) => { 
              setEditingItem(item || (
                dashboardTab === 'faq' ? { category: 'général', question: {fr:'',en:'',pl:''}, answer:{fr:'',en:'',pl:''}, popular: false } : 
                dashboardTab === 'blog' ? { title:{fr:'',en:'',pl:''}, excerpt:{fr:'',en:'',pl:''}, content:{fr:'',en:'',pl:''}, category: 'Actualités', authorId: blogAuthors[0]?.id || '', imageUrl: '', tags: [], readTime: 5 } : 
                dashboardTab === 'shop' ? { name:{fr:'',en:'',pl:''}, author:'', price:0, description:{fr:'',en:'',pl:''}, longDescription:{fr:'',en:'',pl:''}, imageUrl:'', category:'Bande Dessinée', dateAdded: new Date().toISOString(), stock:10 } :
                dashboardTab === 'gallery' ? { title:{fr:'',en:'',pl:''}, author: '', year: '2025', description: {fr:'',en:'',pl:''}, categoryId: galleryCategories[0]?.id || '', url: '', tags: [] } :
                { rank: 'operationnel', name: '', role: {fr:'',en:'',pl:''}, bio: {fr:'',en:'',pl:''}, group: {fr:'',en:'',pl:''}, imageUrl: '' }
              )); 
              setShowModal(true); 
            }} 
            onDeleteItem={deleteAdminItem} 
            onUpdateOrderStatus={(id, s) => setOrders(orders.map(o => o.id === id ? {...o, status: s} : o))}
            onUpdateContestStatus={(id, s) => setContestEntries(contestEntries.map(c => c.id === id ? {...c, status: s} : c))}
            showModal={showModal} setShowModal={setShowModal} editingItem={editingItem} setEditingItem={setEditingItem} onSaveItem={saveAdminItem}
          />
        )}
      </main>

      <Footer onViewChange={setView} />

      {/* CART DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[250] bg-black/70 backdrop-blur-md flex justify-end">
           <div className="w-full max-w-md bg-white dark:bg-gray-900 border-l-8 border-black h-full flex flex-col animate-in slide-in-from-right duration-300">
              <div className="p-6 bg-fibeg-yellow flex justify-between items-center border-b-4 border-black">
                 <h2 className="text-4xl font-comic-header uppercase flex items-center gap-3"><ShoppingCart size={32}/> PANIER</h2>
                 <button onClick={() => setIsCartOpen(false)} className="bg-black text-white p-2 border-2 border-white"><X size={24}/></button>
              </div>
              <div className="flex-grow overflow-y-auto p-6 space-y-4">
                 {cart?.map(item => (
                   <div key={item.id} className="flex gap-4 bg-gray-50 dark:bg-gray-800 border-4 border-black p-4 relative shadow-comic">
                      <img src={item.imageUrl} className="w-16 h-20 object-contain" alt="" />
                      <div className="flex-grow">
                         {/* Fix: use 'lang' state instead of non-existent 'currentLang' */}
                         <h4 className="font-comic-header uppercase text-xl dark:text-white leading-tight mb-2">{item.name[lang]}</h4>
                         <p className="text-fibeg-red font-bold text-xl">{(item.price || 0).toLocaleString()} GNF x {(item.quantity || 0)}</p>
                      </div>
                      <button onClick={() => setCart(cart.filter(i => i.id !== item.id))} className="text-red-500"><Trash2 size={20}/></button>
                   </div>
                 ))}
                 {(!cart || cart.length === 0) && <p className="text-center py-20 font-comic-header text-2xl text-gray-400">Panier vide.</p>}
              </div>
              {cart && cart.length > 0 && (
                <div className="p-8 bg-black text-white border-t-8 border-fibeg-yellow">
                   <div className="flex justify-between items-center mb-8"><span className="text-3xl uppercase font-comic-header text-fibeg-yellow">TOTAL</span><span className="text-4xl font-bold">{(cartTotal || 0).toLocaleString()} GNF</span></div>
                   <button onClick={() => { setView('checkout'); setIsCartOpen(false); }} className="w-full bg-fibeg-yellow text-black font-comic-header py-5 border-4 border-white shadow-comic uppercase text-3xl">Commander <CreditCard className="inline ml-2" size={28}/></button>
                </div>
              )}
           </div>
        </div>
      )}
    </div>
  );
}

export default App;
