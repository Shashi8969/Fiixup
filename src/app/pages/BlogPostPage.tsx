import { SEO } from '../components/SEO';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Calendar, User, Clock, ArrowLeft, Share2 } from 'lucide-react';
import blogPosts from '../data/blogPosts.json';
import { useParams, Link, Navigate } from 'react-router';

export function BlogPostPage() {
  const { id } = useParams<{ id: string }>();
  const post = blogPosts.find(p => p.id === id);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const relatedPosts = blogPosts
    .filter(p => p.id !== post.id && p.category === post.category)
    .slice(0, 3);
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    author: {
      '@type': 'Person',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Fiixup',
      logo: {
        '@type': 'ImageObject',
        url: 'https://fiixup.in/assets/logo.webp',
      },
    },
    datePublished: post.date,
    url: `https://fiixup.in/blog/${post.id}`,
  };
  

  return (
    <>
      <SEO
        title={post.title}
        description={post.excerpt}
        image={post.image}
        url={`/blog/${post.id}`}
        type="article"
        schema={articleSchema}
      />
      
      
      {/* Article Header */}
      <article className="bg-white">
        {/* Back Button */}
        <div className="border-b">
          <div className="container mx-auto px-4 py-4">
            <Link 
              to="/blog" 
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative h-96 overflow-hidden">
          <ImageWithFallback 
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <div className="container mx-auto">
              <span className="bg-blue-600 text-white text-sm font-semibold px-3 py-1 rounded-full">
                {post.category}
              </span>
            </div>
          </div>
        </div>

        {/* Article Content */}
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{post.title}</h1>
            
            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-8 pb-8 border-b">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{post.readTime}</span>
              </div>
              <button className="ml-auto flex items-center gap-2 text-blue-600 hover:text-blue-700">
                <Share2 className="w-4 h-4" />
                Share
              </button>
            </div>

            {/* Article Body */}
            <div className="prose prose-lg max-w-none">
              {post.content.split('\n').map((paragraph, index) => {
                if (paragraph.trim().startsWith('# ')) {
                  return <h1 key={index} className="text-3xl font-bold mt-8 mb-4">{paragraph.replace('# ', '')}</h1>;
                } else if (paragraph.trim().startsWith('## ')) {
                  return <h2 key={index} className="text-2xl font-bold mt-6 mb-3">{paragraph.replace('## ', '')}</h2>;
                } else if (paragraph.trim().startsWith('### ')) {
                  return <h3 key={index} className="text-xl font-semibold mt-4 mb-2">{paragraph.replace('### ', '')}</h3>;
                } else if (paragraph.trim().startsWith('- ')) {
                  return <li key={index} className="ml-4">{paragraph.replace('- ', '')}</li>;
                } else if (paragraph.trim().startsWith('✓ ') || paragraph.trim().startsWith('✗ ')) {
                  return <li key={index} className="ml-4">{paragraph}</li>;
                } else if (paragraph.trim().startsWith('**') && paragraph.trim().endsWith('**')) {
                  return <p key={index} className="font-bold text-lg my-4">{paragraph.replace(/\*\*/g, '')}</p>;
                } else if (paragraph.trim().startsWith('---')) {
                  return <hr key={index} className="my-8" />;
                } else if (paragraph.trim().startsWith('[ ]')) {
                  return (
                    <div key={index} className="flex items-start gap-2 my-2">
                      <input type="checkbox" className="mt-1" disabled />
                      <span>{paragraph.replace('[ ]', '').trim()}</span>
                    </div>
                  );
                } else if (paragraph.trim()) {
                  return <p key={index} className="mb-4 text-gray-700 leading-relaxed">{paragraph}</p>;
                }
                return null;
              })}
            </div>

            {/* Call to Action */}
            <div className="bg-blue-50 p-8 rounded-xl mt-12">
              <h3 className="text-2xl font-bold mb-4">Need Professional Help?</h3>
              <p className="text-gray-700 mb-6">
                Don't let vehicle problems stress you out. fiixup's certified technicians are ready to help with doorstep service across Bangalore, 24/7.
              </p>
              <div className="flex flex-wrap gap-4">
                <a 
                  href="tel:+918197459732"
                  className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors font-semibold"
                >
                  Call Now: +91 81974 59732
                </a>
                <Link 
                  to="/#contact"
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                >
                  Book Service Online
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12">Related Articles</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost) => (
                <Link
                  key={relatedPost.id}
                  to={`/blog/${relatedPost.id}`}
                  className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow group"
                >
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback 
                      src={relatedPost.image}
                      alt={relatedPost.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                      <Calendar className="w-4 h-4" />
                      <span>{relatedPost.date}</span>
                    </div>
                    
                    <h3 className="text-xl font-semibold mb-3 group-hover:text-blue-600 transition-colors">
                      {relatedPost.title}
                    </h3>
                    
                    <p className="text-gray-600 line-clamp-2">
                      {relatedPost.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
