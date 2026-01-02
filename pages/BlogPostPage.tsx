
import React from 'react';
import { BlogPost, BlogAuthor } from '../types';
import { ArrowLeft, Clock, Calendar, User, Share2, Facebook, Twitter, Link as LinkIcon, Quote } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

interface BlogPostPageProps {
  post: BlogPost;
  author: BlogAuthor;
  onBack: () => void;
  currentLang: 'fr' | 'en' | 'pl';
}

const BlogPostPage: React.FC<BlogPostPageProps> = ({ post, author, onBack, currentLang }) => {
  const t: any = {
    fr: { back: 'Retour au Journal', readTime: 'min de lecture', by: 'Rédigé par', share: 'Partager l\'histoire' },
    en: { back: 'Back to Journal', readTime: 'min read', by: 'Written by', share: 'Share the story' },
    pl: { back: 'Ruttoy Journal', readTime: 'min janngugol', by: 'Binndi', share: 'Sankude kabaaru' }
  }[currentLang];

  return (
    <div className="pt-24 pb-20 bg-gray-50 dark:bg-fibeg-dark min-h-screen animate-in fade-in duration-500">
      <div className="max-w-4xl mx-auto px-4">
        {/* Navigation */}
        <button 
          onClick={onBack}
          className="flex items-center gap-2 font-comic-header text-xl uppercase mb-8 hover:text-fibeg-red transition-colors group dark:text-white"
        >
          <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" /> {t.back}
        </button>

        {/* Header de l'article */}
        <header className="mb-12">
          <div className="bg-fibeg-red text-white border-2 border-black px-3 py-1 font-comic-header text-sm inline-block uppercase mb-6 shadow-sm">
            {post.category}
          </div>
          <h1 className="text-5xl md:text-7xl font-comic-header uppercase leading-none mb-8 dark:text-white drop-shadow-sm">
            {post.title[currentLang]}
          </h1>
          
          <div className="flex flex-wrap items-center gap-6 border-y-4 border-black dark:border-white py-6">
            <div className="flex items-center gap-3">
              <img src={author.avatar} className="w-12 h-12 rounded-full border-2 border-black" alt="" />
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase">{t.by}</p>
                <p className="font-comic-header text-xl dark:text-white leading-none">{author.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-6 ml-auto">
              <div className="flex items-center gap-1 text-gray-500 text-sm">
                <Calendar size={16}/> {new Date(post.date).toLocaleDateString()}
              </div>
              <div className="flex items-center gap-1 text-gray-500 text-sm">
                <Clock size={16}/> {post.readTime} {t.readTime}
              </div>
            </div>
          </div>
        </header>

        {/* Hero Image */}
        <div className="mb-12 border-8 border-black shadow-comic bg-white dark:border-white overflow-hidden">
          <img src={post.imageUrl} className="w-full h-auto" alt="" />
        </div>

        {/* Contenu de l'article */}
        <article className="prose prose-xl max-w-none font-comic-body text-gray-800 dark:text-gray-200">
          <div className="bg-white dark:bg-gray-800 border-4 border-black p-8 shadow-comic mb-12 relative">
             <div className="text-2xl font-bold leading-relaxed italic text-fibeg-red mb-0">
               {post.excerpt[currentLang]}
             </div>
          </div>

          <div 
            className="blog-content space-y-8 leading-relaxed text-xl"
            dangerouslySetInnerHTML={{ __html: post.content[currentLang].replace(/\n/g, '<br/>') }}
          />

          {/* Exemple de citation illustrée intégrée */}
          <div className="my-16 relative py-12 px-8 bg-fibeg-yellow border-4 border-black shadow-comic transform rotate-[-1deg]">
             <Quote className="absolute -top-6 left-12 text-black bg-white border-4 border-black p-2 rounded-full" size={64}/>
             <p className="text-3xl font-comic-header uppercase text-black italic text-center leading-tight">
               "Le dessin de presse est le thermomètre de la démocratie. S'il ne bouge pas, c'est que la société dort."
             </p>
          </div>
        </article>

        {/* Footer de l'article / Partage */}
        <footer className="mt-16 pt-8 border-t-4 border-black dark:border-white">
           <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-4">
                 <p className="font-comic-header text-2xl uppercase dark:text-white">{t.share}</p>
                 <div className="flex gap-2">
                    <button className="bg-blue-600 text-white p-2 border-2 border-black hover:-translate-y-1 transition-transform shadow-sm"><Facebook size={20}/></button>
                    <button className="bg-sky-400 text-white p-2 border-2 border-black hover:-translate-y-1 transition-transform shadow-sm"><Twitter size={20}/></button>
                    <button className="bg-gray-200 text-black p-2 border-2 border-black hover:-translate-y-1 transition-transform shadow-sm"><LinkIcon size={20}/></button>
                 </div>
              </div>

              <div className="flex flex-wrap gap-2">
                 {post.tags.map(tag => (
                   <span key={tag} className="text-[10px] font-bold uppercase bg-gray-100 dark:bg-gray-800 border border-black px-2 py-1">#{tag}</span>
                 ))}
              </div>
           </div>

           {/* Auteur Bio Card */}
           <div className="mt-16 bg-white dark:bg-gray-800 border-4 border-black p-8 shadow-comic flex items-center gap-8">
              <img src={author.avatar} className="w-24 h-24 rounded-full border-4 border-black shadow-sm" alt="" />
              <div>
                 <h4 className="font-comic-header text-3xl uppercase dark:text-white mb-2">{author.name}</h4>
                 <p className="text-fibeg-red font-bold uppercase text-xs mb-3">{author.role}</p>
                 <p className="font-comic-body text-gray-600 dark:text-gray-400">{author.bio}</p>
              </div>
           </div>
        </footer>
      </div>
    </div>
  );
};

export default BlogPostPage;
