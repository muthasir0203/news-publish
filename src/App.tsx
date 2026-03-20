import { useState, useMemo } from "react";
import { Header, CategoryBar, NewsCard, Footer, MOCK_NEWS } from "./components/News";
import { motion, AnimatePresence } from "motion/react";
import { TrendingUp, ArrowRight } from "lucide-react";
import { BrowserRouter as Router, Routes, Route, Navigate, useParams, Link } from "react-router-dom";

function HomePage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredNews = useMemo(() => {
    if (activeCategory === "All") return MOCK_NEWS;
    if (activeCategory === "Trending") return MOCK_NEWS.slice(0, 3);
    return MOCK_NEWS.filter(item => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <CategoryBar active={activeCategory} onChange={setActiveCategory} />

      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        {/* Hero Section */}
        {activeCategory === "All" && (
          <section className="mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="lg:col-span-2 relative aspect-[16/9] lg:aspect-auto lg:h-[500px] rounded-3xl overflow-hidden group cursor-pointer"
              >
                <img 
                  src="https://picsum.photos/seed/breaking/1200/800" 
                  alt="Breaking News"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 sm:p-10">
                  <span className="bg-primary text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full w-fit mb-4">
                    Breaking News
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-bold text-white mb-4 max-w-2xl leading-tight">
                    SpaceX Successfully Launches Next-Generation Satellite Constellation
                  </h2>
                  <div className="flex items-center gap-4 text-stone-300 text-sm">
                    <span>By Sarah Jenkins</span>
                    <span>•</span>
                    <span>15 mins ago</span>
                  </div>
                </div>
              </motion.div>

              <div className="flex flex-col gap-6">
                <div className="bg-primary/5 border border-primary/10 rounded-3xl p-6 flex-1">
                  <div className="flex items-center gap-2 text-primary mb-4">
                    <TrendingUp className="w-5 h-5" />
                    <h3 className="font-bold uppercase tracking-wider text-sm">Trending Now</h3>
                  </div>
                  <div className="space-y-6">
                    {MOCK_NEWS.slice(0, 3).map((item, idx) => (
                      <div key={item.id} className="group cursor-pointer">
                        <div className="flex gap-4">
                          <span className="text-3xl font-black text-primary/20 group-hover:text-primary/40 transition-colors">
                            0{idx + 1}
                          </span>
                          <div>
                            <h4 className="font-bold text-stone-800 leading-snug group-hover:text-primary transition-colors line-clamp-2">
                              {item.title}
                            </h4>
                            <span className="text-[11px] text-stone-500 uppercase tracking-wider font-semibold">
                              {item.source}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="mt-8 w-full py-3 bg-primary text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20">
                    View All Trending <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* News Grid */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              {activeCategory} News
              <div className="h-1 w-12 bg-primary rounded-full" />
            </h2>
            <div className="flex gap-2">
              <button className="px-4 py-1.5 bg-stone-100 hover:bg-stone-200 rounded-full text-xs font-bold transition-colors">
                Latest
              </button>
              <button className="px-4 py-1.5 text-stone-500 hover:bg-stone-100 rounded-full text-xs font-bold transition-colors">
                Popular
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div 
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            >
              {filteredNews.length > 0 ? (
                filteredNews.map((item) => (
                  <Link key={item.id} to={`/news/${item.id}`}>
                    <NewsCard item={item} />
                  </Link>
                ))
              ) : (
                <div className="col-span-full py-20 text-center">
                  <p className="text-stone-500 font-medium italic">No news found in this category yet.</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </section>
      </main>
    </>
  );
}

function NewsDetailPage() {
  const { id } = useParams();
  const newsItem = MOCK_NEWS.find(item => item.id === id);

  if (!newsItem) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="flex-1 max-w-4xl mx-auto px-4 py-12 w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Link to="/" className="text-primary font-bold text-sm flex items-center gap-2 mb-8 hover:underline">
          <ArrowRight className="w-4 h-4 rotate-180" /> Back to Home
        </Link>
        
        <div className="mb-8">
          <span className="bg-primary text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full w-fit mb-4 inline-block">
            {newsItem.category}
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-stone-900 mb-6 leading-tight">
            {newsItem.title}
          </h1>
          <div className="flex items-center gap-4 text-stone-500 text-sm border-b border-stone-200 pb-8">
            <span className="font-bold text-stone-800">{newsItem.source}</span>
            <span>•</span>
            <span>{newsItem.time}</span>
          </div>
        </div>

        <div className="aspect-video rounded-3xl overflow-hidden mb-10 shadow-xl">
          <img 
            src={newsItem.image} 
            alt={newsItem.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="prose prose-stone max-w-none">
          <p className="text-xl text-stone-700 leading-relaxed mb-6 font-medium">
            {newsItem.description}
          </p>
          <p className="text-stone-600 leading-relaxed mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          <p className="text-stone-600 leading-relaxed mb-6">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          </p>
        </div>
      </motion.div>
    </main>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/news/:id" element={<NewsDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}
