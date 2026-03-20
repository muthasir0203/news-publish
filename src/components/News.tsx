import React from "react";
import { motion } from "motion/react";
import { Search, Menu, Bell, User, TrendingUp, Clock, Share2, Bookmark } from "lucide-react";
import { useState } from "react";

export interface NewsItem {
  id: string;
  title: string;
  category: string;
  time: string;
  image: string;
  source: string;
  description: string;
}

export const MOCK_NEWS: NewsItem[] = [
  {
    id: "1",
    title: "Global Markets Reach Record Highs Amid Economic Optimism",
    category: "Business",
    time: "2h ago",
    image: "https://picsum.photos/seed/finance/800/600",
    source: "Financial Pulse",
    description: "Investors are showing renewed confidence as inflation data suggests a cooling trend across major economies."
  },
  {
    id: "2",
    title: "New Breakthrough in Sustainable Energy Storage Technology",
    category: "Tech",
    time: "4h ago",
    image: "https://picsum.photos/seed/tech/800/600",
    source: "TechDaily",
    description: "Researchers have developed a new battery chemistry that could double the capacity of current lithium-ion cells."
  },
  {
    id: "3",
    title: "Championship Finals: Underdogs Secure Historic Victory",
    category: "Sports",
    time: "5h ago",
    image: "https://picsum.photos/seed/sports/800/600",
    source: "SportCenter",
    description: "In a stunning upset, the local favorites were defeated in the final minutes of the season's biggest game."
  },
  {
    id: "4",
    title: "The Future of Urban Living: Green Cities of 2050",
    category: "Lifestyle",
    time: "7h ago",
    image: "https://picsum.photos/seed/city/800/600",
    source: "ModernLiving",
    description: "Architects and urban planners are reimagining city spaces to integrate more nature and reduce carbon footprints."
  },
  {
    id: "5",
    title: "Health: 5 Superfoods You Should Include in Your Diet",
    category: "Health",
    time: "8h ago",
    image: "https://picsum.photos/seed/food/800/600",
    source: "HealthLine",
    description: "Nutritionists highlight key ingredients that can boost your immune system and overall well-being."
  },
  {
    id: "6",
    title: "Space Exploration: Mars Mission Enters Final Phase",
    category: "Science",
    time: "10h ago",
    image: "https://picsum.photos/seed/space/800/600",
    source: "ScienceDaily",
    description: "The international space agency confirms that the landing module is on track for its historic touchdown next month."
  }
];

export const CATEGORIES = ["All", "Trending", "Business", "Tech", "Sports", "Lifestyle", "Health", "Science"];

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-stone-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-stone-100 rounded-lg lg:hidden">
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">R</span>
            </div>
            <span className="text-xl font-bold tracking-tight hidden sm:block">
              Red<span className="text-primary">Pulse</span>
            </span>
          </div>
        </div>

        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input 
              type="text" 
              placeholder="Search news..." 
              className="w-full bg-stone-100 border-none rounded-full py-2 pl-10 pr-4 focus:ring-2 focus:ring-primary/20 text-sm outline-none transition-all"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <button className="p-2 hover:bg-stone-100 rounded-full relative">
            <Bell className="w-5 h-5 text-stone-600" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-white"></span>
          </button>
          <button className="flex items-center gap-2 p-1 pr-3 hover:bg-stone-100 rounded-full transition-colors">
            <div className="w-8 h-8 bg-stone-200 rounded-full flex items-center justify-center overflow-hidden">
              <User className="w-5 h-5 text-stone-500" />
            </div>
            <span className="text-sm font-medium hidden sm:block">Sign In</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export function CategoryBar({ active, onChange }: { active: string, onChange: (cat: string) => void }) {
  return (
    <div className="bg-white border-b border-stone-200 sticky top-16 z-40">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-6 overflow-x-auto no-scrollbar py-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => onChange(cat)}
              className={`text-sm font-medium whitespace-nowrap transition-colors relative pb-1 ${
                active === cat ? "text-primary" : "text-stone-500 hover:text-stone-800"
              }`}
            >
              {cat}
              {active === cat && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export const NewsCard: React.FC<{ item: NewsItem }> = ({ item }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-md transition-all group flex flex-col h-full"
    >
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={item.image} 
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-primary text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md shadow-lg">
            {item.category}
          </span>
        </div>
      </div>
      
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center gap-2 text-[11px] text-stone-500 mb-2">
          <span className="font-semibold text-stone-700">{item.source}</span>
          <span>•</span>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {item.time}
          </div>
        </div>
        
        <h3 className="text-lg font-bold leading-tight mb-2 group-hover:text-primary transition-colors line-clamp-2">
          {item.title}
        </h3>
        
        <p className="text-sm text-stone-600 line-clamp-2 mb-4">
          {item.description}
        </p>
        
        <div className="mt-auto pt-4 border-t border-stone-100 flex items-center justify-between">
          <button className="text-xs font-bold text-primary hover:underline flex items-center gap-1">
            Read More
          </button>
          <div className="flex items-center gap-3">
            <button className="p-1 hover:text-primary transition-colors">
              <Bookmark className="w-4 h-4" />
            </button>
            <button className="p-1 hover:text-primary transition-colors">
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-400 py-12 mt-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">R</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                RedPulse
              </span>
            </div>
            <p className="max-w-sm mb-6">
              Your daily pulse of the world. Delivering curated news and insights directly to you, 24/7.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary transition-colors">Business</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Technology</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Sports</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Entertainment</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2026 RedPulse News. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">Facebook</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
