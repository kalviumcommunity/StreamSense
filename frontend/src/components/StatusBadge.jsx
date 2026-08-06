import React from 'react';
import { motion } from 'framer-motion';

export default function StatusBadge({ status }) {
  if (status === 'Renew') {
    return (
      <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700">
        Renew
      </span>
    );
  }
  
  if (status === 'Monitor') {
    return (
      <span className="rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-700">
        Monitor
      </span>
    );
  }
  
  if (status === 'Remove') {
    return (
      <motion.span
        animate={{ opacity: [1, 0.6, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="inline-block rounded-full border border-rose-500/20 bg-rose-500/10 px-3 py-1 text-xs font-semibold text-rose-700"
      >
        Remove
      </motion.span>
    );
  }
  
  return (
    <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
      {status}
    </span>
  );
}
