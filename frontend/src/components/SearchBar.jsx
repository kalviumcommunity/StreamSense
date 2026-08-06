import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SearchBar({ value, onChange, placeholder = "Search..." }) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <motion.div 
      initial={false}
      animate={{ 
        width: isFocused ? '100%' : '100%',
        maxWidth: isFocused ? '400px' : '320px',
          borderColor: isFocused ? 'rgba(78, 168, 255, 0.45)' : 'rgba(148, 163, 184, 0.22)'
      }}
        className="relative flex items-center overflow-hidden rounded-2xl border bg-white/85 shadow-[0_10px_28px_rgba(15,23,42,0.06)] backdrop-blur-md transition-colors"
    >
      <div className="pl-4 pr-2 text-slate-400">
          <Search size={18} className={isFocused ? 'text-[#4ea8ff]' : 'text-slate-400'} />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={placeholder}
          className="w-full bg-transparent border-none outline-none py-2.5 pr-4 text-sm text-slate-900 placeholder-slate-400"
      />
    </motion.div>
  );
}
