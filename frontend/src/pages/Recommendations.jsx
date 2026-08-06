import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, AlertTriangle, XCircle, Filter } from 'lucide-react';
import { contentData } from '../data/contentData';
import RecommendationCard from '../components/RecommendationCard';

const Recommendations = () => {
  const [activeTab, setActiveTab] = useState('All');
  const [sortBy, setSortBy] = useState('Engagement Score');

  const tabs = [
    { id: 'All', label: 'All', color: 'bg-blue-500' },
    { id: 'Renew', label: 'Renew', color: 'bg-emerald-500' },
    { id: 'Monitor', label: 'Monitor', color: 'bg-amber-500' },
    { id: 'Remove', label: 'Remove', color: 'bg-rose-500' }
  ];

  const counts = {
    Renew: contentData?.filter(i => i.recommendation === 'Renew').length || 0,
    Monitor: contentData?.filter(i => i.recommendation === 'Monitor').length || 0,
    Remove: contentData?.filter(i => i.recommendation === 'Remove').length || 0,
  };

  const filteredData = useMemo(() => {
    let data = contentData || [];
    if (activeTab !== 'All') {
      data = data.filter(item => item.recommendation === activeTab);
    }

    return data.sort((a, b) => {
      if (sortBy === 'Engagement Score') return b.engagementScore - a.engagementScore;
      if (sortBy === 'Title') return a.title.localeCompare(b.title);
      if (sortBy === 'Rating') return b.avgRating - a.avgRating;
      return 0;
    });
  }, [activeTab, sortBy]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mx-auto min-h-screen max-w-7xl space-y-8 p-6 text-slate-900 md:p-8"
    >
      <div className="panel-strong flex flex-col items-start justify-between gap-4 p-6 md:flex-row md:items-center">
        <div>
          <div className="section-label mb-3">Recommendation board</div>
          <h1 className="page-title">Recommendation Center</h1>
        </div>
        
        <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 backdrop-blur-xl">
          <Filter className="h-4 w-4 text-slate-400" />
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="cursor-pointer border-none bg-transparent text-sm text-slate-700 outline-none"
          >
            <option value="Engagement Score" className="bg-white">Sort by Engagement</option>
            <option value="Title" className="bg-white">Sort by Title</option>
            <option value="Rating" className="bg-white">Sort by Rating</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="panel flex items-center justify-between p-6">
          <div>
            <p className="mb-1 text-sm text-slate-500">Renew</p>
            <p className="text-3xl font-bold text-emerald-600">{counts.Renew}</p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
            <Award className="h-6 w-6" />
          </div>
        </div>
        
        <div className="panel flex items-center justify-between p-6">
          <div>
            <p className="mb-1 text-sm text-slate-500">Monitor</p>
            <p className="text-3xl font-bold text-amber-600">{counts.Monitor}</p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/10 text-amber-600">
            <AlertTriangle className="h-6 w-6" />
          </div>
        </div>
        
        <div className="panel flex items-center justify-between p-6">
          <div>
            <p className="mb-1 text-sm text-slate-500">Remove</p>
            <p className="text-3xl font-bold text-rose-600">{counts.Remove}</p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-500/10 text-rose-600">
            <XCircle className="h-6 w-6" />
          </div>
        </div>
      </div>

      <div className="flex gap-6 overflow-x-auto border-b border-slate-200 pb-1 no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`relative pb-3 px-1 text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === tab.id ? 'text-slate-900' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <motion.div
                layoutId="activeTab"
                className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full ${tab.color}`}
              />
            )}
          </button>
        ))}
      </div>

      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode='popLayout'>
          {filteredData.map((item, idx) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2, delay: idx * 0.05 }}
            >
              <RecommendationCard item={item} />
            </motion.div>
          ))}
        </AnimatePresence>
        
        {filteredData.length === 0 && (
          <div className="col-span-full py-12 text-center text-slate-500">
            No content found in this category.
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default Recommendations;
