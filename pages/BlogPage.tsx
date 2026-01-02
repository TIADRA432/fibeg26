
import React, { useState, useMemo } from 'react';
import SectionTitle from '../components/SectionTitle';
import ComicCard from '../components/ComicCard';
import { BlogPost, BlogAuthor, BlogCategory } from '../types';
import { Search, Clock, User, Tag, ArrowRight, Newspaper } from 'lucide-react';

interface BlogPageProps {
  posts: BlogPost[];
  authors: BlogAuthor[];
  onViewPost: (post: BlogPost) => void;
  currentLang: 'fr' | 'en' | 'pl';
}

const BlogPage: React.FC<BlogPageProps> = ({ posts, authors, onViewPost, currentLang }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<BlogCategory | 'Tous'>('Tous');

  const t: any = {
    fr: { search: 'Chercher un article...', all: 'Tous', readTime: 'min de lecture', by: 'Par', latest: 'Dernières Actus', featured: 'À la Une' },
    en: { search: 'Search articles...', all: 'All', readTime: 'min read', by: 'By', latest: 'Latest News', featured: 'Featured' },
    pl: { search: 'Dabaade kabaaru...', all: 'Kof', readTime: 'min janngude', by: 'E juuɗe', latest: 'Kabaaru Keesu', featured: 'Heeri' }
  }[currentLang];

  const categories: BlogCategory[] = ['Actualités', 'Concours', 'BD Africaine', 'Interviews', 'Formation', 'Jeunesse'];

  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const matchesSearch = post.title[currentLang].toLowerCase().includes(searchTerm.toLowerCase()) || 
                           post.excerpt[currentLang].toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === 'Tous' || post.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [posts, searchTerm, activeCategory, currentLang]);

  const featuredPost = useMemo(() => posts.find(p => p.featured), [posts]);

  return (
    <div className="pt-24 pb-20 bg-white dark:bg-fibeg-dark min-h-screen px-4 transition-colors">
      <SectionTitle title="Journal FIBEG" subtitle="L'Art et la Plume" color="red" />

      {/* Featured Article Section */}
      {featuredPost && activeCategory === 'Tous' && !searchTerm && (
        <section className="max-w-7xl mx-auto mb-16">
          <div 
            className="group cursor-pointer relative bg-black border-8 border-black shadow-comic overflow-hidden flex flex-col lg:flex-row min-h-[500px]"
            onClick={() => onViewPost(featuredPost)}
          >
            <div className="lg:w-3/5 relative overflow-hidden">
              <img 
                src={featuredPost.imageUrl} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                alt="" 
              />
              <div className="absolute top-6 left-6 bg-fibeg-yellow border-4 border-black px-4 py-2 font-comic-header text-xl rotate-[-3deg] shadow-comic">
                {t.featured}
              </div>
            </div>
            <div className="lg:w-2/5 p-8 lg:p-12 flex flex-col justify-center bg-white dark:bg-gray-900 border-t-8 lg:border-t-0 lg:border-l-8 border-black">
              <span className="bg-fibeg-red text-white px-3 py-1 font-comic-header text-sm uppercase self-start mb-6 border-2 border-black">
                {featuredPost.category}
              </span>
              <h2 className="text-4xl lg:text-6xl font-comic-header uppercase leading-none mb-6 dark:text-white group-hover:text-fibeg-red transition-colors">
                {featuredPost.title[currentLang]}
              </h2>
              <p className="font-comic-body text-xl text-gray-600 dark:text-gray-300 mb-8 italic">
                {featuredPost.excerpt[currentLang]}
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <button className="bg-fibeg-yellow border-4 border-black px-8 py-3 font-comic-header text-xl uppercase shadow-comic hover:-translate-y-1 transition-transform flex items-center gap-2">
                  Lire l'histoire <ArrowRight size={20}/>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Search & Filter Bar */}
      <div className="max-w-7xl mx-auto mb-12 flex flex-col md:flex-row gap-6 items-center">
        <div className="relative w-full md:w-1/3">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder={t.search}
            className="w-full pl-12 pr-4 py-3 border-4 border-black font-comic-body text-lg dark:bg-gray-800 dark:text-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap gap-2 justify-center">
          <button 
            onClick={() => setActiveCategory('Tous')}
            className={`px-4 py-2 font-comic-header uppercase border-2 border-black transition-all ${activeCategory === 'Tous' ? 'bg-fibeg-yellow -translate-y-1 shadow-comic' : 'bg-white dark:bg-gray-700 dark:text-white'}`}
          >
            {t.all}
          </button>
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 font-comic-header uppercase border-2 border-black transition-all ${activeCategory === cat ? 'bg-fibeg-yellow -translate-y-1 shadow-comic' : 'bg-white dark:bg-gray-700 dark:text-white'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Articles */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPosts.length > 0 ? filteredPosts.map(post => {
          const author = authors.find(a => a.id === post.authorId);
          return (
            <ComicCard key={post.id} className="flex flex-col h-full group dark:bg-gray-800 dark:border-white">
              <div className="aspect-[16/9] border-2 border-black mb-4 overflow-hidden relative cursor-pointer" onClick={() => onViewPost(post)}>
                <img src={post.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="" />
                <div className="absolute bottom-2 left-2 bg-white border-2 border-black px-2 py-0.5 text-[10px] font-comic-header uppercase">
                  {post.category}
                </div>
              </div>
              
              <div className="flex-grow">
                <div className="flex items-center gap-4 text-[10px] font-bold text-gray-400 uppercase mb-2">
                  <span className="flex items-center gap-1"><Clock size={12}/> {post.readTime} {t.readTime}</span>
                  <span className="flex items-center gap-1"><Newspaper size={12}/> {new Date(post.date).toLocaleDateString()}</span>
                </div>
                <h3 className="text-2xl font-comic-header uppercase mb-4 dark:text-white group-hover:text-fibeg-red transition-colors leading-tight cursor-pointer" onClick={() => onViewPost(post)}>
                  {post.title[currentLang]}
                </h3>
                <p className="font-comic-body text-sm text-gray-500 dark:text-gray-400 line-clamp-3 mb-6">
                  {post.excerpt[currentLang]}
                </p>
              </div>

              <div className="mt-auto pt-4 border-t-2 border-dashed border-gray-100 dark:border-gray-700 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img src={author?.avatar} className="w-8 h-8 rounded-full border-2 border-black" alt="" />
                  <span className="text-[10px] font-bold uppercase dark:text-gray-300">{author?.name}</span>
                </div>
                <button onClick={() => onViewPost(post)} className="text-fibeg-red font-comic-header uppercase text-sm flex items-center gap-1 hover:translate-x-1 transition-transform">
                  Lire <ArrowRight size={14}/>
                </button>
              </div>
            </ComicCard>
          );
        }) : (
          <div className="col-span-full py-20 text-center">
            <Newspaper size={64} className="mx-auto text-gray-200 mb-6" />
            <p className="font-comic-header text-3xl text-gray-400">Aucun article ne correspond à votre recherche.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogPage;
