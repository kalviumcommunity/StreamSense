import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Palette, Bell, Shield, Moon, Sun } from 'lucide-react';

const Toggle = ({ enabled, onChange }) => (
  <div 
    onClick={() => onChange(!enabled)}
    className={`h-6 w-11 cursor-pointer rounded-full p-1 transition-colors duration-200 ease-in-out ${enabled ? 'bg-[#4ea8ff]' : 'bg-slate-300'}`}
  >
    <div className={`h-4 w-4 rounded-full bg-white shadow-md transform transition-transform duration-200 ease-in-out ${enabled ? 'translate-x-5' : 'translate-x-0'}`} />
  </div>
);

const Settings = () => {
  const [name, setName] = useState('John Doe');
  const [email, setEmail] = useState('john.doe@streamsense.io');
  const [darkMode, setDarkMode] = useState(true);
  const [compactMode, setCompactMode] = useState(false);
  
  const [notifs, setNotifs] = useState({
    email: true,
    push: true,
    weekly: true,
    removal: true,
    dataset: false
  });

  const accentColors = [
    { name: 'sky', value: 'bg-[#4ea8ff]' },
    { name: 'indigo', value: 'bg-[#8ca7ff]' },
    { name: 'cyan', value: 'bg-[#6edbff]' },
    { name: 'slate', value: 'bg-slate-500' },
    { name: 'mint', value: 'bg-emerald-400' }
  ];
  const [selectedColor, setSelectedColor] = useState('sky');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="mx-auto min-h-screen max-w-4xl space-y-8 p-6 text-slate-900 md:p-8"
    >
      <div className="panel-strong p-6 md:p-8">
        <div className="section-label mb-3">Control room</div>
        <h1 className="page-title">Settings</h1>
        <p className="page-subtitle">Tune profile, appearance, and notification behavior for the workspace.</p>
      </div>

      <motion.div variants={itemVariants} className="panel overflow-hidden">
        <div className="flex items-center border-b border-slate-200 p-6">
          <User className="mr-3 h-5 w-5 text-[#4ea8ff]" />
          <h2 className="text-xl font-semibold text-slate-900">Profile</h2>
        </div>
        <div className="p-6 space-y-6">
          <div className="flex items-center gap-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-indigo-500 text-2xl font-bold text-white shadow-lg shadow-cyan-500/15">
              JD
            </div>
            <div>
              <h3 className="text-lg font-medium text-slate-900">{name}</h3>
              <p className="text-slate-500">Content Acquisition Manager</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="ml-1 text-sm text-slate-500">Full Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="soft-input"
              />
            </div>
            <div className="space-y-2">
              <label className="ml-1 text-sm text-slate-500">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-3.5 h-4 w-4 text-slate-400" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="soft-input pl-10"
                />
              </div>
            </div>
          </div>
          <div className="pt-2">
            <button className="rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 px-6 py-2.5 font-medium text-white transition-colors shadow-lg shadow-cyan-500/15 hover:from-cyan-300 hover:to-indigo-400">
              Save Changes
            </button>
          </div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="panel overflow-hidden">
        <div className="flex items-center border-b border-slate-200 p-6">
          <Palette className="mr-3 h-5 w-5 text-[#8ca7ff]" />
          <h2 className="text-xl font-semibold text-slate-900">Appearance</h2>
        </div>
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="mb-1 font-medium text-slate-900">Theme</h3>
              <p className="text-sm text-slate-500">A soft, airy interface inspired by the reference treatment</p>
            </div>
            <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-white/90 p-1">
              <button 
                onClick={() => setDarkMode(true)}
                className={`rounded-full p-2 transition-colors ${darkMode ? 'bg-slate-900 text-white' : 'text-slate-400 hover:text-slate-900'}`}
              >
                <Moon className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setDarkMode(false)}
                className={`rounded-full p-2 transition-colors ${!darkMode ? 'bg-cyan-400 text-white' : 'text-slate-400 hover:text-slate-900'}`}
              >
                <Sun className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-4">
            <div>
              <h3 className="mb-1 font-medium text-slate-900">Accent Color</h3>
              <p className="text-sm text-slate-500">Choose your primary brand color</p>
            </div>
            <div className="flex gap-3">
              {accentColors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  className={`h-8 w-8 rounded-full ${color.value} ${selectedColor === color.name ? 'ring-2 ring-[#4ea8ff] ring-offset-2 ring-offset-white' : 'opacity-70 hover:opacity-100'} transition-all`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-4">
            <div>
              <h3 className="mb-1 font-medium text-slate-900">Compact Mode</h3>
              <p className="text-sm text-slate-500">Reduce spacing and font sizes</p>
            </div>
            <Toggle enabled={compactMode} onChange={setCompactMode} />
          </div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="panel overflow-hidden">
        <div className="flex items-center border-b border-slate-200 p-6">
          <Bell className="mr-3 h-5 w-5 text-[#8ca7ff]" />
          <h2 className="text-xl font-semibold text-slate-900">Notifications</h2>
        </div>
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="mb-1 font-medium text-slate-900">Email Notifications</h3>
              <p className="text-sm text-slate-500">Receive daily summaries via email</p>
            </div>
            <Toggle enabled={notifs.email} onChange={(val) => setNotifs({...notifs, email: val})} />
          </div>
          
          <div className="flex items-center justify-between border-t border-slate-100 pt-4">
            <div>
              <h3 className="mb-1 font-medium text-slate-900">Push Notifications</h3>
              <p className="text-sm text-slate-500">Get alerts in your browser</p>
            </div>
            <Toggle enabled={notifs.push} onChange={(val) => setNotifs({...notifs, push: val})} />
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-4">
            <div>
              <h3 className="mb-1 font-medium text-slate-900">Weekly Report Alerts</h3>
              <p className="text-sm text-slate-500">Notify when weekly reports are ready</p>
            </div>
            <Toggle enabled={notifs.weekly} onChange={(val) => setNotifs({...notifs, weekly: val})} />
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-4">
            <div>
              <h3 className="mb-1 flex items-center font-medium text-slate-900">
                Content Removal Alerts
                <Shield className="ml-2 h-3.5 w-3.5 text-rose-500" />
              </h3>
              <p className="text-sm text-slate-500">Critical alerts for dropping metrics</p>
            </div>
            <Toggle enabled={notifs.removal} onChange={(val) => setNotifs({...notifs, removal: val})} />
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-4">
            <div>
              <h3 className="mb-1 font-medium text-slate-900">New Dataset Alerts</h3>
              <p className="text-sm text-slate-500">Notify when new data is uploaded</p>
            </div>
            <Toggle enabled={notifs.dataset} onChange={(val) => setNotifs({...notifs, dataset: val})} />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Settings;
