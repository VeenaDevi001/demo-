/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Send, 
  Youtube, 
  Twitter, 
  Mail, 
  AlertCircle, 
  CheckCircle2, 
  ExternalLink,
  MessageSquare,
  ShieldCheck,
  Compass
} from 'lucide-react';

export default function ContactUs() {
  // Form submission state
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Basic Validation
    if (!formData.fullName || !formData.email || !formData.subject || !formData.message) {
      setErrorMsg('All fields are requested to securely complete the handshake transmission.');
      return;
    }

    setIsSubmitting(true);

    // Simulate safe API routing
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ fullName: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  const socialCoordinates = [
    {
      label: "Telegram Community",
      value: "t.me/realdrophunter",
      description: "Immediate high frequency alerts and flash drops.",
      link: "https://t.me",
      icon: <Send className="text-violet-400 fill-violet-400/20" size={24} />,
      colorClass: "hover:border-violet-500/50 backdrop-blur-lg bg-white/5"
    },
    {
      label: "YouTube Alpha Channel",
      value: "youtube.com/@realdrophunter",
      description: "Direct walk-through guides, wallets, and testnet setups.",
      link: "https://youtube.com",
      icon: <Youtube className="text-red-400" size={24} />,
      colorClass: "hover:border-red-500/50 backdrop-blur-lg bg-white/5"
    },
    {
      label: "Twitter / X Profile",
      value: "@RealDropHunter",
      description: "Weekly threads decoding hot retroactive networks.",
      link: "https://twitter.com",
      icon: <Twitter className="text-blue-400" size={24} />,
      colorClass: "hover:border-blue-500/50 backdrop-blur-lg bg-white/5"
    },
    {
      label: "Official Support Email",
      value: "support@realdrophunter.xyz",
      description: "Direct enquiries regarding partnership proposals.",
      link: "mailto:support@realdrophunter.xyz",
      icon: <Mail className="text-amber-400" size={24} />,
      colorClass: "hover:border-amber-500/50 backdrop-blur-lg bg-white/5"
    }
  ];

  return (
    <div id="contact-us-container" className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Page Title Header */}
      <div className="space-y-3 text-center">
        <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/5 border border-white/10 text-[#FBBF24] font-mono text-xs rounded-full">
          <MessageSquare size={12} className="text-[#FBBF24]" />
          <span>CONTACT CENTER</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
          Sync with the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9333EA] to-[#FBBF24]">Hunters</span>
        </h1>
        <p className="text-white/60 max-w-xl mx-auto text-sm sm:text-base">
          Have an emerging Web3 network, partnership opportunity, or community feature suggest? Route your signal directly to our core diagnostic pack.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column: Direct coordinates board */}
        <div className="lg:col-span-5 space-y-6">
          <h2 className="text-2xl font-bold text-white tracking-tight font-display">Direct Alpha Coordinates</h2>
          <p className="text-white/60 text-sm leading-relaxed">
            Contact us through our official social structures or drop your message directly into our workspace. We check partnership proposals daily.
          </p>

          <div className="space-y-4 pt-2">
            {socialCoordinates.map((coord, i) => (
              <a
                href={coord.link}
                target="_blank"
                rel="noopener noreferrer"
                key={i}
                id={`social-coord-${i}`}
                className={`p-4 rounded-xl border border-white/5 flex items-start space-x-4 transition-all duration-300 hover:-translate-y-0.5 shadow-md group ${coord.colorClass}`}
              >
                <div className="p-2.5 bg-white/5 rounded-lg border border-white/10">
                  {coord.icon}
                </div>
                <div className="space-y-0.5">
                  <span className="block text-xs uppercase font-mono tracking-wider text-white/40 font-semibold animate-pulse">
                    {coord.label}
                  </span>
                  <span className="block text-sm font-bold text-white group-hover:text-[#FBBF24] font-mono flex items-center space-x-1 transition-colors">
                    <span>{coord.value}</span>
                    <ExternalLink size={12} className="opacity-40 inline ml-1" />
                  </span>
                  <p className="text-white/60 text-xs">{coord.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Right Column: Modern contact form */}
        <div className="lg:col-span-7">
          <div className="p-6 sm:p-10 backdrop-blur-lg bg-white/5 border border-white/10 rounded-3xl shadow-2xl space-y-6 relative overflow-hidden">
            
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-[#6D28D9]/5 rounded-full blur-[80px]" />

            <div className="relative z-10 space-y-6">
              <h2 className="text-2xl font-bold text-white tracking-tight flex items-center space-x-2 font-display">
                <span>Secure Contact Handshake</span>
              </h2>

              {isSubmitted ? (
                /* Glowing transmission Success Message */
                <div id="contact-success-panel" className="py-8 text-center space-y-4 animate-fade-in bg-white/5 p-6 rounded-2xl border border-white/10">
                  <div className="p-3 bg-white/5 max-w-fit mx-auto rounded-full text-[#FBBF24] border border-white/10 animate-pulse">
                    <ShieldCheck size={40} className="text-[#FBBF24]" />
                  </div>
                  <h3 className="text-xl font-bold text-white font-sans text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">
                    Handshake Transmission Secured!
                  </h3>
                  <p className="text-white/70 text-sm leading-relaxed max-w-md mx-auto">
                    Your transmission has been encrypted and successfully routed back to the **Real Drop Hunter** pack headquarters. Keep an eye on your coordinates, we will synchronize shortly.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-5 py-2.5 bg-[#6D28D9] hover:brightness-115 text-white font-bold font-mono text-xs rounded-full uppercase tracking-wider transition-all cursor-pointer shadow-[0_4px_12px_rgba(109,40,217,0.3)] animate-bounce mt-4"
                  >
                    Send Another Telegram Signal
                  </button>
                </div>
              ) : (
                /* Interactive Form fields */
                <form id="contact-action-form" onSubmit={handleFormSubmit} className="space-y-4">
                  {errorMsg && (
                    <div className="p-3 bg-rose-950/40 border border-rose-900/30 rounded-xl flex items-center space-x-2 text-rose-300 text-xs">
                      <AlertCircle size={16} className="text-rose-400" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name input */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold uppercase tracking-wider text-[#FBBF24]">
                        Full Name / Handle
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        id="form-input-fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="e.g. Satoshi Hunter"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 hover:border-white/20 focus:border-[#6D28D9]/50 focus:ring-1 focus:ring-[#6D28D9]/30 rounded-xl text-sm text-white placeholder-white/30 outline-none transition-colors"
                      />
                    </div>

                    {/* Email address input */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold uppercase tracking-wider text-[#FBBF24]">
                        Signal Coordinates (Email)
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="form-input-email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="yourname@domain.com"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 hover:border-white/20 focus:border-[#6D28D9]/50 focus:ring-1 focus:ring-[#6D28D9]/30 rounded-xl text-sm text-white placeholder-white/30 outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Subject Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold uppercase tracking-wider text-[#FBBF24]">
                      Transmission Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      id="form-input-subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="e.g. Partnership Request / Protocol Feature Request"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 hover:border-white/20 focus:border-[#6D28D9]/50 focus:ring-1 focus:ring-[#6D28D9]/30 rounded-xl text-sm text-white placeholder-white/30 outline-none transition-colors"
                    />
                  </div>

                  {/* Message box */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold uppercase tracking-wider text-[#FBBF24]">
                      Message Core Signal
                    </label>
                    <textarea
                      name="message"
                      id="form-input-message"
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Input the alpha step, token address detail, project links, or query here..."
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 hover:border-white/20 focus:border-[#6D28D9]/50 focus:ring-1 focus:ring-[#6D28D9]/30 rounded-xl text-xs sm:text-sm text-white placeholder-white/30 outline-none transition-colors resize-none leading-relaxed"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    id="form-submit-btn"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-[#6D28D9] hover:brightness-115 font-bold rounded-xl text-xs sm:text-sm text-white uppercase tracking-wider transition-all disabled:opacity-50 flex items-center justify-center space-x-2 shadow-lg shadow-[#6D28D9]/30 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>SECURING SIGNAL KEY...</span>
                      </>
                    ) : (
                      <>
                        <Send size={15} className="fill-white" />
                        <span>SEND ENCRYPTED SIGNAL MESSAGE</span>
                      </>
                    )}
                  </button>

                </form>
              )}

            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
