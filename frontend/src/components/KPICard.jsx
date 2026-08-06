import React from 'react';
import { motion } from 'framer-motion';
import { Users, UserMinus, CheckCircle, Clock, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const iconMap = {
  Users,
  UserMinus,
  CheckCircle,
  Clock,
  TrendingUp,
};

export default function KPICard({ title, value, change, trend, icon, color, description, index = 0 }) {
  const IconComponent = iconMap[icon] || Users;
  const isPositive = trend === 'up';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, boxShadow: `0 0 20px ${color}20` }}
      className="flex flex-col justify-between rounded-2xl border border-white/70 bg-white/75 p-6 backdrop-blur-xl"
    >
      <div className="mb-4 flex items-start justify-between">
        <div
          className="flex items-center justify-center rounded-2xl border border-white/70 p-3"
          style={{ backgroundColor: `${color}20`, color }}
        >
          <IconComponent size={24} strokeWidth={2} />
        </div>
        <div
          className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
            isPositive ? 'bg-emerald-500/15 text-emerald-600' : 'bg-rose-500/15 text-rose-600'
          }`}
        >
          {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {change}
        </div>
      </div>

      <div>
        <h3 className="mb-1 text-sm font-medium text-slate-500">{title}</h3>
        <div className="mb-2 text-3xl font-bold text-slate-900">{value}</div>
        <p className="text-xs text-slate-500">{description}</p>
      </div>
    </motion.div>
  );
}
