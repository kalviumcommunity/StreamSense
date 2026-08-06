import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UploadCloud } from 'lucide-react';

const DatasetUpload = () => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    alert('Upload functionality coming in next sprint!');
  };

  const handleUploadClick = () => {
    alert('Upload functionality coming in next sprint!');
  };

  const recentUploads = [
    { name: 'engagement_data_july.csv', size: '12.4 MB', date: 'Jul 18, 2025', status: 'Processed', records: '45,230 records' },
    { name: 'viewer_metrics_q2.xlsx', size: '8.7 MB', date: 'Jul 10, 2025', status: 'Processed', records: '32,100 records' },
    { name: 'ratings_export.csv', size: '3.2 MB', date: 'Jul 5, 2025', status: 'Processing', records: '12,800 records' },
  ];

  const getStatusBadge = (status) => {
    const colors = {
      Processed: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50',
      Processing: 'bg-amber-500/20 text-amber-400 border-amber-500/50',
      Failed: 'bg-rose-500/20 text-rose-400 border-rose-500/50'
    };
    return (
      <span className={`px-2 py-1 text-xs rounded-full border ${colors[status] || colors.Processed}`}>
        {status}
      </span>
    );
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto min-h-screen max-w-5xl space-y-8 p-6 text-slate-900 md:p-8"
    >
      <div>
        <div className="section-label mb-3">Dataset intake</div>
        <h1 className="page-title mb-2">Dataset Upload</h1>
        <p className="page-subtitle">Upload your viewer engagement data for analysis</p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <div 
            className={`rounded-2xl border-2 border-dashed p-12 text-center transition-all duration-300 ${
              isDragging 
                ? 'border-[#4ea8ff] bg-cyan-400/10' 
                : 'border-slate-200 bg-white/80 hover:bg-white'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={handleUploadClick}
          >
            <div className="flex flex-col items-center justify-center cursor-pointer">
              <div className={`mb-4 rounded-full p-4 ${isDragging ? 'bg-cyan-400/15' : 'bg-slate-100'}`}>
                <UploadCloud className={`h-10 w-10 ${isDragging ? 'text-[#4ea8ff]' : 'text-slate-400'}`} />
              </div>
              <h3 className="mb-1 text-lg font-semibold">Drag & drop your files here</h3>
              <p className="mb-4 text-sm text-slate-500">or click to browse</p>
              <p className="text-xs text-slate-400">CSV, XLSX, JSON (Max 50MB)</p>
            </div>
          </div>

          <button 
            onClick={handleUploadClick}
            className="w-full rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 px-4 py-3 font-medium text-white transition-all shadow-lg shadow-cyan-500/15 hover:from-cyan-300 hover:to-indigo-400"
          >
            Upload Files
          </button>

          <div className="panel overflow-hidden">
            <div className="border-b border-slate-200 p-6">
              <h2 className="text-xl font-semibold text-slate-900">Recent Uploads</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th className="px-6 py-4 font-medium">File Name</th>
                    <th className="px-6 py-4 font-medium">Size</th>
                    <th className="px-6 py-4 font-medium">Date</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 font-medium">Records</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentUploads.map((file, idx) => (
                    <tr key={idx} className="transition-colors hover:bg-slate-50">
                      <td className="px-6 py-4 font-medium text-slate-900">{file.name}</td>
                      <td className="px-6 py-4 text-slate-500">{file.size}</td>
                      <td className="px-6 py-4 text-slate-500">{file.date}</td>
                      <td className="px-6 py-4">{getStatusBadge(file.status)}</td>
                      <td className="px-6 py-4 text-slate-500">{file.records}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Dataset Summary */}
        <div className="space-y-6">
          <div className="panel p-6">
            <h2 className="mb-6 text-xl font-semibold text-slate-900">Dataset Summary</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <span className="text-slate-500">Total Records</span>
                <span className="font-semibold text-slate-900">90,130</span>
              </div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <span className="text-slate-500">Last Updated</span>
                <span className="font-semibold text-slate-900">Jul 18, 2025</span>
              </div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <span className="text-slate-500">Data Sources</span>
                <span className="font-semibold text-slate-900">3 files</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Data Quality</span>
                <span className="font-semibold text-emerald-600">96.2%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DatasetUpload;
