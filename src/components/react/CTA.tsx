import React, { useState } from 'react';
import * as LucideIcons from 'lucide-react';
const { Phone, Send, MessageSquare, CheckCircle2, AlertCircle, Loader2, ChevronDown } = LucideIcons as any;
import { motion } from 'framer-motion';

const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbwZzrzEoF_Wdm5aeZnPamdSwu2BSzyzewzRZdpTF8tTK6DJNF0c49y9LxRjVOEeBRiw/exec';

export default function CTA() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'submitting') return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const isBot = Boolean(formData.get('_honeypot'));
    if (isBot) {
      return;
    }

    const payload = {
      'Student Name': String(formData.get('Student Name') ?? '').trim(),
      'Contact Number': String(formData.get('Contact Number') ?? '').trim(),
      'Academic Interest': String(formData.get('Academic Interest') ?? '').trim(),
      _honeypot: false,
    };

    if (!payload['Student Name'] || !payload['Contact Number'] || !payload['Academic Interest']) {
      setStatus('error');
      setErrorMessage('Please fill in all fields before submitting.');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
      setErrorMessage('Unable to submit right now. Please try again or reach us via WhatsApp.');
    }
  };

  return (
    <section id="contact" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 overflow-hidden">
        <div className="absolute top-[10%] left-[5%] w-[40rem] h-[40rem] bg-primary-400/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[5%] w-[30rem] h-[30rem] bg-primary-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-3 sm:px-8 md:px-12 lg:px-16 relative z-10">
        <div className="glass-card overflow-hidden flex flex-col lg:flex-row border-white/40">
          {/* Left: Callback Info */}
          <div className="lg:w-2/5 bg-white/20 p-5 sm:p-10 lg:p-12 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-white/40">
            <h2 className="text-xl min-[360px]:text-2xl sm:text-3xl md:text-4xl text-center lg:text-left mb-4 sm:mb-8 leading-tight text-slate-900 text-balance break-words">
              Start Your Academic Transformation
            </h2>
            <p className="text-slate-600 mb-7 sm:mb-10 leading-relaxed text-sm min-[360px]:text-base sm:text-lg font-light text-center lg:text-left">
              Join Akshay Classes today and secure a future built on strong foundations and expert guidance.
            </p>
            
            <div className="space-y-5 sm:space-y-8 w-fit max-w-full mx-auto lg:mx-0 lg:w-full">
              <a href="tel:+917733081208" className="flex items-center gap-3.5 sm:gap-5 group">
                <div className="w-11 h-11 sm:w-14 sm:h-14 shrink-0 bg-primary-500 text-white rounded-2xl flex items-center justify-center group-hover:scale-110 transition-all shadow-xl shadow-primary-500/20">
                  <Phone size={20} className="sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mb-1">Direct Line</div>
                  <div className="text-base min-[360px]:text-lg sm:text-xl font-bold text-slate-900 tracking-tight whitespace-nowrap">+91 77330 81208</div>
                </div>
              </a>

              <a href="https://wa.me/917733081208" className="flex items-center gap-3.5 sm:gap-5 group">
                <div className="w-11 h-11 sm:w-14 sm:h-14 shrink-0 bg-green-500 text-white rounded-2xl flex items-center justify-center group-hover:scale-110 transition-all shadow-xl shadow-green-500/20">
                  <MessageSquare size={20} className="sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mb-1">WhatsApp</div>
                  <div className="text-base min-[360px]:text-lg sm:text-xl font-bold text-slate-900 tracking-tight">Quick Inquiry</div>
                </div>
              </a>
            </div>

            <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-slate-200/50 text-center lg:text-left">
                <div className="text-[10px] font-bold text-primary-500 uppercase tracking-widest mb-2">Availability</div>
                <div className="text-sm sm:text-base text-slate-700 font-bold">Morning & Evening Batches</div>
            </div>
          </div>

          {/* Right: Short Form */}
          <div className="lg:w-3/5 p-5 sm:p-10 lg:p-12 bg-white/40">
            <h3 className="text-base min-[360px]:text-lg sm:text-xl font-bold text-slate-900 mb-6 sm:mb-8 uppercase tracking-wider sm:tracking-widest text-center lg:text-left">Request Callback</h3>
            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* Honeypot checkbox for bot protection */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="_honeypot">Leave this unchecked</label>
                <input
                  id="_honeypot"
                  type="checkbox"
                  name="_honeypot"
                  defaultChecked={false}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">Student Name</label>
                  <input 
                    type="text" 
                    name="Student Name"
                    required
                    placeholder="E.g. John Doe"
                    className="w-full px-4 sm:px-5 py-3.5 sm:py-4 bg-white/85 border border-slate-300 rounded-2xl text-slate-900 placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">Contact Number</label>
                  <input 
                    type="tel" 
                    name="Contact Number"
                    required
                    placeholder="XXXXX XXXXX"
                    className="w-full px-4 sm:px-5 py-3.5 sm:py-4 bg-white/85 border border-slate-300 rounded-2xl text-slate-900 placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">Academic Interest</label>
                <div className="relative">
                  <select
                    name="Academic Interest"
                    required
                    defaultValue=""
                    className="w-full px-4 sm:px-5 py-3.5 sm:py-4 pr-12 bg-white/85 border border-slate-300 rounded-2xl hover:border-slate-400 focus:bg-white focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30 transition-all appearance-none text-slate-700"
                  >
                    <option value="" disabled>Select Grade/Class</option>
                    <option>Classes 6th - 10th</option>
                    <option>Classes 11th - 12th</option>
                    <option>Engineering Programs</option>
                    <option>Olympiad / NTSE</option>
                  </select>
                  <ChevronDown size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500" />
                </div>
              </div>

              {status === 'success' && (
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-green-50 border border-green-200 text-green-800 text-sm font-medium" role="status">
                  <CheckCircle2 size={18} className="shrink-0 text-green-600" />
                  <span>Thank you! Your callback request has been received. We will contact you shortly.</span>
                </div>
              )}

              {status === 'error' && errorMessage && (
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm font-medium" role="alert">
                  <AlertCircle size={18} className="shrink-0 text-red-600" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <button 
                type="submit"
                disabled={status === 'submitting'}
                className="w-full bg-primary-500 text-white px-4 sm:px-6 py-3.5 sm:py-4 rounded-full text-xs min-[360px]:text-sm sm:text-base md:text-lg font-bold hover:bg-primary-600 disabled:opacity-70 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 sm:gap-3 shadow-xl shadow-primary-500/20 group uppercase tracking-wide min-[360px]:tracking-wider sm:tracking-widest"
              >
                {status === 'submitting' ? (
                  <>
                    <span>Submitting...</span> <Loader2 size={16} className="shrink-0 min-[360px]:w-[18px] min-[360px]:h-[18px] sm:w-5 sm:h-5 animate-spin" />
                  </>
                ) : (
                  <>
                    <span>Submit Request</span> <Send size={16} className="shrink-0 min-[360px]:w-[18px] min-[360px]:h-[18px] sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
