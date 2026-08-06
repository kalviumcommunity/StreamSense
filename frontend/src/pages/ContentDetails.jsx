import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, CheckCircle, Pause, Star, TrendingUp, Shield, Info } from 'lucide-react';
import { contentData } from '../data/contentData';
import { engagementTrendData } from '../data/chartData';
import EngagementTrendChart from '../components/Charts/EngagementTrendChart';
import StatusBadge from '../components/StatusBadge';

const ContentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Find item or use a mock if contentData doesn't have it (or if contentData is undefined)
  const item = contentData?.find(c => c.id === id || c.id === parseInt(id)) || {
    id: id,
    title: 'Unknown Title',
    type: 'Movie',
    genre: 'Unknown',
    year: '2025',
    recommendation: 'Monitor',
    watchTime: 0,
    completionRate: 0,
    pauseFrequency: 0,
    avgRating: 0,
    engagementScore: 0,
    retentionImpact: 'Low',
  };

  if (!item) {
    return (
      <div className="flex h-full flex-col items-center justify-center text-slate-900">
        <h2 className="mb-4 text-2xl font-bold">Content not found</h2>
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center text-[#4ea8ff] transition-colors hover:text-slate-900"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Go Back
        </button>
      </div>
    );
  }

  const getExplanation = (status) => {
    switch(status) {
      case 'Renew':
        return `This title shows strong viewer engagement with high completion rates and positive retention impact. The engagement score of ${item.engagementScore}/10 indicates consistent viewer interest, making it a strong candidate for renewal.`;
      case 'Monitor':
        return `This title shows moderate engagement metrics. While some indicators are promising, others suggest room for improvement. Continued monitoring is recommended before making a final decision.`;
      case 'Remove':
        return `This title shows declining engagement with low completion rates and minimal retention impact. The data suggests reallocating resources to better-performing content.`;
      default:
        return 'Not enough data to provide a recommendation explanation.';
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Renew': return 'border-emerald-500';
      case 'Monitor': return 'border-amber-500';
      case 'Remove': return 'border-rose-500';
      default: return 'border-blue-500';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="mx-auto min-h-screen max-w-7xl space-y-6 p-6 text-slate-900 md:p-8"
    >
      <button 
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center text-slate-500 transition-colors hover:text-slate-900"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Back
      </button>

      {/* Hero Section */}
      <div className="panel-strong flex flex-col items-start justify-between gap-6 p-8 md:flex-row md:items-center">
        <div>
          <h1 className="mb-3 text-3xl font-bold md:text-4xl">{item.title}</h1>
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
            <span className="rounded-full bg-white/80 px-3 py-1">{item.type}</span>
            <span className="rounded-full bg-white/80 px-3 py-1">{item.genre}</span>
            <span className="rounded-full bg-white/80 px-3 py-1">{item.year}</span>
          </div>
        </div>
        <StatusBadge status={item.recommendation} />
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { label: 'Watch Time', value: `${item.watchTime} min avg`, icon: Clock, color: 'text-[#4ea8ff]' },
          { label: 'Completion Rate', value: `${item.completionRate}%`, icon: CheckCircle, color: 'text-emerald-600' },
          { label: 'Pause Frequency', value: `${item.pauseFrequency} per session`, icon: Pause, color: 'text-amber-600' },
          { label: 'Avg Rating', value: `${item.avgRating}/5`, icon: Star, color: 'text-amber-600' },
          { label: 'Engagement Score', value: `${item.engagementScore}/10`, icon: TrendingUp, color: 'text-[#8ca7ff]' },
          { label: 'Retention Impact', value: item.retentionImpact, icon: Shield, color: 'text-rose-600' }
        ].map((metric, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="panel flex items-center rounded-2xl p-5 transition-colors hover:bg-white/90"
          >
            <div className={`mr-4 rounded-lg bg-white/80 p-3 ${metric.color}`}>
              <metric.icon className="h-6 w-6" />
            </div>
            <div>
              <p className="mb-1 text-sm text-slate-500">{metric.label}</p>
              <p className="text-xl font-semibold text-slate-900">{metric.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="panel p-6">
        <h2 className="mb-6 text-xl font-semibold text-slate-900">Engagement Trend</h2>
        <div className="h-[300px] w-full">
          <EngagementTrendChart data={engagementTrendData} />
        </div>
      </div>

      <div className={`panel rounded-2xl p-6 ${getStatusColor(item.recommendation)}`}>
        <div className="flex items-start">
          <Info className="mr-4 mt-1 h-6 w-6 flex-shrink-0 text-[#4ea8ff]" />
          <div>
            <h3 className="mb-2 text-lg font-semibold text-slate-900">Why this recommendation?</h3>
            <p className="leading-relaxed text-slate-600">
              {getExplanation(item.recommendation)}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ContentDetails;
