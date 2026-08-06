import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MonitorPlay, Mail, Lock, Eye, EyeOff, ShieldCheck, Sparkles } from 'lucide-react';

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const onSubmit = (data) => {
    console.log('Login credentials:', data);
    navigate('/dashboard');
  };

  return (
    <div className="app-shell min-h-screen overflow-hidden p-4 sm:p-6 lg:p-8">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-[1500px] overflow-hidden rounded-[38px] border border-white/80 bg-white/75 shadow-[0_32px_120px_rgba(15,23,42,0.1)] lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative flex flex-col justify-between overflow-hidden border-b border-white/70 bg-[radial-gradient(circle_at_top_left,_rgba(78,168,255,0.18),_transparent_30%),linear-gradient(140deg,_#b8dbff,_#f5f9ff)] p-8 sm:p-10 lg:border-b-0 lg:border-r lg:p-12">
          <div className="absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(255,255,255,0.45)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.45)_1px,transparent_1px)] [background-size:44px_44px]" />

          <div className="relative z-10 flex items-center gap-3 text-slate-700">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/20 bg-white/85 text-[#4ea8ff] shadow-[0_14px_40px_rgba(15,23,42,0.08)]">
              <MonitorPlay className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">StreamSense</p>
              <p className="text-sm text-slate-700">Content intelligence for streaming teams</p>
            </div>
          </div>

          <div className="relative z-10 max-w-xl space-y-6">
            <div className="section-label">Decision layer</div>
            <h1 className="text-5xl font-semibold tracking-tight text-slate-900 sm:text-6xl">
              Clear signals for every title in the library.
            </h1>
            <p className="max-w-lg text-base leading-7 text-slate-600">
              A calm yet authoritative workspace for renewal, retention, and recommendation decisions that feel designed rather than templated.
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="panel p-4">
                <div className="mb-2 flex items-center gap-2 text-[#4ea8ff]"><ShieldCheck className="h-4 w-4" /> Secure access</div>
                <p className="text-sm leading-6 text-slate-600">Designed for portfolio reviews, ops check-ins, and stakeholder reporting.</p>
              </div>
              <div className="panel p-4">
                <div className="mb-2 flex items-center gap-2 text-[#8ca7ff]"><Sparkles className="h-4 w-4" /> Refined focus</div>
                <p className="text-sm leading-6 text-slate-600">Balanced surfaces, subtle motion, and a calm hierarchy for complex data.</p>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap gap-3 pt-8 text-xs text-slate-500">
            <span className="pill">Executive reporting</span>
            <span className="pill">Retention analysis</span>
            <span className="pill">Content ops</span>
          </div>
        </div>

        <div className="flex items-center justify-center p-6 sm:p-10 lg:p-12">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="panel-strong w-full max-w-[520px] p-8 sm:p-10"
          >
            <div className="mb-10 flex flex-col items-center text-center">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-[22px] bg-gradient-to-br from-cyan-400 to-indigo-500 text-white shadow-[0_18px_50px_rgba(78,168,255,0.18)]">
                <MonitorPlay className="h-8 w-8" />
              </div>
              <h1 className="mb-2 text-3xl font-semibold tracking-tight text-white">Sign in</h1>
              <p className="text-sm text-slate-500">Use your workspace account to enter the command center.</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Email Address</label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                    <Mail className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="email"
                    className={`soft-input pl-11 ${errors.email ? 'border-rose-400/60' : ''}`}
                    placeholder="you@company.com"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: { value: /^\S+@\S+$/i, message: 'Invalid email format' },
                    })}
                  />
                </div>
                {errors.email && <p className="mt-1.5 text-xs font-medium text-rose-300">{errors.email.message}</p>}
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Password</label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                    <Lock className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className={`soft-input pl-11 pr-12 ${errors.password ? 'border-rose-400/60' : ''}`}
                    placeholder="••••••••"
                    {...register('password', {
                      required: 'Password is required',
                      minLength: { value: 6, message: 'Minimum 6 characters' },
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 transition hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                {errors.password && <p className="mt-1.5 text-xs font-medium text-rose-300">{errors.password.message}</p>}
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    type="checkbox"
                    className="h-4 w-4 rounded border-slate-300 bg-white text-cyan-400 focus:ring-cyan-400 focus:ring-offset-white"
                    {...register('rememberMe')}
                  />
                  <label htmlFor="remember-me" className="ml-2 block cursor-pointer text-sm text-slate-600">
                    Remember me
                  </label>
                </div>
                <div className="text-sm">
                  <a href="#" className="font-medium text-[#7ce8ff] transition hover:text-white">
                    Forgot password?
                  </a>
                </div>
              </div>

              <button type="submit" className="w-full rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 px-4 py-3.5 text-base font-semibold text-white transition hover:from-cyan-300 hover:to-indigo-400">
                Sign In
              </button>
            </form>
            <p className="mt-8 text-center text-xs text-slate-500">Prototype workspace only. No backend authentication wired.</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Login;
