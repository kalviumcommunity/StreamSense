import React, { useState, useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';
import ContentTable from '../components/ContentTable';
import { contentData } from '../data/contentData';

const Analytics = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState({
    genre: 'All',
    type: 'All',
    tier: 'All',
    recommendation: 'All'
  });

  const handleFilterChange = useCallback((filters) => {
    setActiveFilters(filters);
  }, []);

  const filteredData = useMemo(() => {
    let data = contentData || [];

    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      data = data.filter(item => item.title.toLowerCase().includes(lowerQuery));
    }

    if (activeFilters.genre !== 'All') {
      data = data.filter(item => item.genre === activeFilters.genre);
    }
    if (activeFilters.type !== 'All') {
      data = data.filter(item => item.type === activeFilters.type);
    }
    if (activeFilters.tier !== 'All') {
      data = data.filter(item => item.subscriptionTier === activeFilters.tier);
    }
    if (activeFilters.recommendation !== 'All') {
      data = data.filter(item => item.recommendation === activeFilters.recommendation);
    }

    return data;
  }, [searchQuery, activeFilters]);

  const totalTitles = filteredData.length;
  const avgEngagement = filteredData.length > 0
    ? (filteredData.reduce((acc, curr) => acc + curr.engagementScore, 0) / filteredData.length).toFixed(1)
    : 0;
  
  const renewCount = filteredData.filter(item => item.recommendation === 'Renew').length;
  const monitorCount = filteredData.filter(item => item.recommendation === 'Monitor').length;
  const removeCount = filteredData.filter(item => item.recommendation === 'Remove').length;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="panel-strong p-6 md:p-8">
        <div className="section-label mb-3">Analytics room</div>
        <h1 className="page-title mb-2">Content performance analysis</h1>
        <p className="page-subtitle">Deep dive into your library's performance metrics and analytics.</p>
      </div>

      <div className="panel p-6">
        <div className="mb-6">
          <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Search titles..." />
        </div>
        <div>
          <Filters onFilterChange={handleFilterChange} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
        <div className="panel rounded-2xl p-4 text-center">
          <p className="mb-1 text-sm text-slate-500">Total Titles</p>
          <p className="text-2xl font-bold text-slate-900">{totalTitles}</p>
        </div>
        <div className="panel rounded-2xl p-4 text-center">
          <p className="mb-1 text-sm text-slate-500">Avg Engagement</p>
          <p className="text-2xl font-bold text-[#4ea8ff]">{avgEngagement}</p>
        </div>
        <div className="panel rounded-2xl p-4 text-center">
          <p className="mb-1 text-sm text-slate-500">Renew</p>
          <p className="text-2xl font-bold text-emerald-600">{renewCount}</p>
        </div>
        <div className="panel rounded-2xl p-4 text-center">
          <p className="mb-1 text-sm text-slate-500">Monitor</p>
          <p className="text-2xl font-bold text-amber-600">{monitorCount}</p>
        </div>
        <div className="panel rounded-2xl p-4 text-center">
          <p className="mb-1 text-sm text-slate-500">Remove</p>
          <p className="text-2xl font-bold text-rose-600">{removeCount}</p>
        </div>
      </div>

      <ContentTable data={filteredData} />
    </motion.div>
  );
};

export default Analytics;
