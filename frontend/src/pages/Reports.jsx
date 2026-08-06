import React from 'react';
import { motion } from 'framer-motion';
import { FileText, FileDown, Sheet, Calendar, Download, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { reportsData } from '../data/reportsData';

const Reports = () => {
  const handleDownload = () => {
    alert('Download functionality coming in next sprint!');
  };

  const chartData = [
    { month: 'Feb', reports: 2 },
    { month: 'Mar', reports: 3 },
    { month: 'Apr', reports: 5 },
    { month: 'May', reports: 4 },
    { month: 'Jun', reports: 2 },
    { month: 'Jul', reports: 4 },
  ];

  const getStatusBadge = (status) => {
    return status === 'Ready' 
      ? <span className="px-2 py-1 text-xs rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/50">Ready</span>
      : <span className="px-2 py-1 text-xs rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/50">Generating</span>;
  };

  const getTypeBadge = (type) => {
    return type === 'Weekly'
      ? <span className="px-2 py-1 text-xs rounded-md bg-blue-500/20 text-blue-400">Weekly</span>
      : <span className="px-2 py-1 text-xs rounded-md bg-purple-500/20 text-purple-400">Monthly</span>;
  };

  // Mock data fallback if reportsData is not available
  const safeReportsData = reportsData || [
    { id: 1, title: 'Engagement Overview Q3', type: 'Monthly', date: 'Jul 01, 2025', status: 'Ready', highlights: ['Overall engagement up 12%', 'Top genre: Sci-Fi'] },
    { id: 2, title: 'Weekly Churn Analysis', type: 'Weekly', date: 'Jul 15, 2025', status: 'Ready', highlights: ['Churn rate stabilized at 4.2%', 'New series driving retention'] },
    { id: 3, title: 'Mid-July Performance', type: 'Weekly', date: 'Jul 22, 2025', status: 'Generating', highlights: ['Processing viewer metrics...'] },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto min-h-screen max-w-7xl space-y-8 p-6 text-slate-900 md:p-8"
    >
      <div className="panel-strong flex flex-col items-start justify-between gap-4 p-6 md:flex-row md:items-center">
        <div>
          <div className="section-label mb-3">Reports studio</div>
          <h1 className="page-title">Reports & Analytics</h1>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 px-4 py-2 text-sm font-medium text-white transition-all shadow-lg shadow-cyan-500/15 hover:from-cyan-300 hover:to-indigo-400">
            <FileText className="mr-2 h-4 w-4" />
            Generate Weekly Report
          </button>
          <button className="flex items-center rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-all shadow-[0_10px_28px_rgba(15,23,42,0.08)] hover:bg-slate-50">
            <Calendar className="mr-2 h-4 w-4" />
            Generate Monthly Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {safeReportsData.map((report, idx) => (
            <motion.div 
              key={report.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="panel flex flex-col justify-between gap-6 rounded-2xl p-6 transition-colors hover:bg-white/90 sm:flex-row"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-slate-900">{report.title}</h3>
                  {getTypeBadge(report.type)}
                  {getStatusBadge(report.status)}
                </div>
                <p className="mb-4 flex items-center text-sm text-slate-500">
                  <Calendar className="mr-1 h-3.5 w-3.5" /> {report.date}
                </p>
                <ul className="space-y-1">
                  {report.highlights.map((item, i) => (
                    <li key={i} className="flex items-center text-sm text-slate-600 before:mr-2 before:h-1.5 before:w-1.5 before:rounded-full before:bg-slate-400 before:content-['']">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex sm:flex-col gap-3 justify-center sm:justify-start">
                <button 
                  onClick={handleDownload}
                  disabled={report.status !== 'Ready'}
                  className={`flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    report.status === 'Ready' 
                        ? 'bg-slate-900 text-white hover:bg-slate-800' 
                        : 'cursor-not-allowed bg-slate-100 text-slate-400'
                  }`}
                >
                    <FileDown className="mr-2 h-4 w-4" />
                  PDF
                </button>
                <button 
                  onClick={handleDownload}
                  disabled={report.status !== 'Ready'}
                  className={`flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    report.status === 'Ready' 
                        ? 'bg-slate-900 text-white hover:bg-slate-800' 
                        : 'cursor-not-allowed bg-slate-100 text-slate-400'
                  }`}
                >
                    <Sheet className="mr-2 h-4 w-4" />
                  CSV
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="panel p-6">
            <h2 className="mb-6 flex items-center text-xl font-semibold text-slate-900">
              <TrendingUp className="mr-2 h-5 w-5 text-[#4ea8ff]" />
              Report Analytics
            </h2>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    cursor={{ fill: '#4ea8ff', opacity: 0.08 }}
                    contentStyle={{ backgroundColor: '#ffffff', border: '1px solid rgba(148,163,184,0.2)', borderRadius: '8px' }}
                  />
                  <Bar dataKey="reports" fill="#4ea8ff" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-4 text-center text-sm text-slate-500">Reports generated over last 6 months</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Reports;
