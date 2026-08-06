import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import StatusBadge from './StatusBadge';

export default function RecommendationCard({ item, index = 0 }) {
  const navigate = useNavigate();

  const getStatusColor = (status) => {
    if (status === 'Renew') return 'bg-emerald-500';
    if (status === 'Monitor') return 'bg-amber-500';
    if (status === 'Remove') return 'bg-rose-500';
    return 'bg-slate-500';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -5, boxShadow: '0 10px 30px -10px rgba(15, 23, 42, 0.16)' }}
      onClick={() => navigate(`/content/${item.id}`)}
      className="flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/70 bg-white/75 backdrop-blur-xl"
    >
      <div className={`h-1 w-full ${getStatusColor(item.recommendation)}`} />

      <div
        className="flex h-32 w-full items-center justify-center opacity-80 transition-opacity hover:opacity-100"
        style={{ backgroundColor: item.thumbnailColor }}
      >
        <span className="text-4xl font-bold uppercase tracking-widest text-white/45">{item.title.substring(0, 2)}</span>
      </div>

      <div className="flex flex-grow flex-col p-5">
        <div className="mb-2 flex items-start justify-between">
          <h3 className="line-clamp-1 text-lg font-bold text-slate-900" title={item.title}>
            {item.title}
          </h3>
          <StatusBadge status={item.recommendation} />
        </div>

        <div className="mb-4 flex items-center gap-2 text-xs text-slate-500">
          <span className="rounded bg-slate-100 px-2 py-0.5">{item.type}</span>
          <span>•</span>
          <span>{item.genre}</span>
          <span>•</span>
          <span>{item.releaseYear}</span>
        </div>

        <div className="mt-auto">
          <div className="mb-1 flex items-end justify-between text-xs">
            <span className="text-slate-500">Engagement Score</span>
            <span className="font-semibold text-slate-900">{item.engagementScore}/10</span>
          </div>
          <div className="mb-3 h-1.5 w-full rounded-full bg-slate-100">
            <div
              className={`h-1.5 rounded-full ${getStatusColor(item.recommendation)}`}
              style={{ width: `${(item.engagementScore / 10) * 100}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Views: {(item.totalViews / 1000000).toFixed(1)}M</span>
            <span>Completion: {item.completionRate}%</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
