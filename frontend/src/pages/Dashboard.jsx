import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import KPICard from '../components/KPICard';
import RecommendationCard from '../components/RecommendationCard';
import EngagementTrendChart from '../components/Charts/EngagementTrendChart';
import GenreDistributionChart from '../components/Charts/GenreDistributionChart';
import RetentionChart from '../components/Charts/RetentionChart';
import CompletionRateChart from '../components/Charts/CompletionRateChart';
import { kpiData } from '../data/kpiData';
import { engagementTrendData, genreDistributionData, retentionByTypeData, completionRateData } from '../data/chartData';
import { contentData } from '../data/contentData';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Dashboard = () => {
  const recentRecommendations = contentData?.slice(0, 4) || [];

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 lg:space-y-8"
    >
      <motion.div variants={itemVariants} className="grid gap-4 lg:grid-cols-[1.4fr_0.9fr]">
        <div className="panel-strong overflow-hidden p-6 md:p-8">
          <div className="section-label mb-4">Streaming command center</div>
          <h1 className="page-title mb-4">Signal-rich decisions for the catalog.</h1>
          <p className="page-subtitle mb-6">
            Track what deserves renewal, what needs monitoring, and where the library is losing momentum.
          </p>
          <div className="flex flex-wrap gap-3">
            <span className="pill"><span className="h-2 w-2 rounded-full bg-[#4ea8ff]" />{currentDate}</span>
            <span className="pill">Library health: 92% stable</span>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          <div className="panel flex items-center justify-between p-5">
            <div>
              <p className="section-label">Active titles</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">1.2k</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-[#4ea8ff]">01</div>
          </div>
          <div className="panel flex items-center justify-between p-5">
            <div>
              <p className="section-label">Renew signals</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">84%</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-400/10 text-[#8ca7ff]">02</div>
          </div>
          <div className="panel flex items-center justify-between p-5">
            <div>
              <p className="section-label">Risk watch</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">17</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-400/10 text-rose-200">03</div>
          </div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-1 gap-4 md:grid-cols-3 xl:grid-cols-5">
        {kpiData?.map((kpi, index) => (
          <KPICard
            key={kpi.id}
            title={kpi.title}
            value={kpi.value}
            change={kpi.change}
            trend={kpi.trend}
            icon={kpi.icon}
            color={kpi.color}
            description={kpi.description}
            index={index}
          />
        ))}
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <EngagementTrendChart data={engagementTrendData} />
        <GenreDistributionChart data={genreDistributionData} />
        <RetentionChart data={retentionByTypeData} />
        <CompletionRateChart data={completionRateData} />
      </motion.div>

      <motion.div variants={itemVariants} className="panel p-6 md:p-7">
        <div className="mb-6 flex items-center justify-between gap-3">
          <h2 className="text-xl font-semibold text-slate-900">Recent Recommendations</h2>
          <Link to="/recommendations" className="text-sm font-medium text-[#4ea8ff] transition hover:text-slate-900">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-4">
          {recentRecommendations.map((item, index) => (
            <RecommendationCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
