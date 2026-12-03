import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  PiSparkleBold,
  PiPaperclipBold,
  PiMicrophoneBold,
  PiPaperPlaneRightBold,
  PiScalesBold,
  PiBookOpenTextBold,
  PiShieldCheckBold,
  PiLightningBold,
  PiChatCircleTextBold,
  PiFileTextBold,
  PiNotePencilBold,
  PiFolderBold,
  PiGlobeBold,
  PiLockKeyBold,
  PiArrowRightBold,
} from "react-icons/pi";
import { User } from "../../myTypes";
import { useAppDispatch } from "../../hooks/redux-hooks";
import { anonymousLogin } from "../../slices/authSlice";

const Landing: React.FC = () => {
  const [heroInput, setHeroInput] = useState("");
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const userString = localStorage.getItem("userInfo");
  const user: User | null = userString ? JSON.parse(userString) : null;

  const handleStartChat = async (queryText?: string) => {
    const query = (queryText || heroInput).trim();

    if (!user) {
      const action = await dispatch(anonymousLogin());
      if (anonymousLogin.fulfilled.match(action)) {
        const newUserString = localStorage.getItem("userInfo");
        const newUser: User | null = newUserString ? JSON.parse(newUserString) : null;
        const targetChatId = newUser?.chatId || "default";

        if (query) {
          sessionStorage.setItem("pending_initial_query", query);
        }
        navigate(`/chat/${targetChatId}`);
      }
    } else {
      const targetChatId = user.chatId || "default";
      if (query) {
        sessionStorage.setItem("pending_initial_query", query);
      }
      navigate(`/chat/${targetChatId}`);
    }
  };

  const samplePromptPills = [
    "What are tenant rights against arbitrary rent increases?",
    "What steps should I take if my employer refuses to pay my overdue salary?",
    "What are my constitutional rights upon police arrest?",
    "How to resolve a land boundary dispute?",
  ];

  const trustedLogos = [
    { name: "NLSIU, Bengaluru", label: "NLSIU" },
    { name: "NLU, Jodhpur", label: "NLU" },
    { name: "Commonwealth Lawyers Assoc.", label: "CLA" },
    { name: "Legal Service India", label: "LSI" },
    { name: "IJIRL Law Journal", label: "IJIRL" },
    { name: "Erode Law College", label: "ELC" },
    { name: "ResearchGate", label: "RG" },
    { name: "Sunday Guardian", label: "SG" },
  ];

  return (
    <div className="min-h-screen bg-[#0f0f12] text-white selection:bg-amber-500 selection:text-black">
      {/* 1. Top Navigation Bar (Fixed Navbar) */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0f0f12]/90 backdrop-blur-md border-b border-white/10 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-gold flex items-center justify-center shadow-gold group-hover:scale-105 transition-transform overflow-hidden">
              <img
                src="/advoc_ai_logo.jpg"
                alt="Advoc AI Logo"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif-legal text-xl md:text-2xl font-bold text-white tracking-tight leading-none">
                Advoc AI
              </span>
              <span className="text-[10px] text-amber-400 font-medium tracking-wider uppercase mt-1">
                Legal Intelligence System
              </span>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-8">
            <a href="#features" className="text-slate-300 hover:text-amber-400 text-sm font-medium transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="text-slate-300 hover:text-amber-400 text-sm font-medium transition-colors">
              How it works
            </a>
            <a href="#coverage" className="text-slate-300 hover:text-amber-400 text-sm font-medium transition-colors">
              Coverage
            </a>
            <a href="#privacy" className="text-slate-300 hover:text-amber-400 text-sm font-medium transition-colors">
              Privacy
            </a>
          </div>

          <div className="flex items-center gap-3">
            {user ? (
              <button
                onClick={() => handleStartChat()}
                className="bg-gradient-gold hover:opacity-95 text-black font-bold text-sm px-5 py-2.5 rounded-xl shadow-gold transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
              >
                <span>Workspace</span>
                <PiArrowRightBold className="w-4 h-4" />
              </button>
            ) : (
              <>
                <a
                  href="/login"
                  className="text-slate-200 hover:text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors"
                >
                  Login
                </a>
                <button
                  onClick={() => handleStartChat()}
                  className="bg-gradient-gold hover:opacity-95 text-black font-bold text-sm px-5 py-2.5 rounded-xl shadow-gold transition-all active:scale-95 cursor-pointer"
                >
                  Start Free
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
        {/* Background Radial Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-amber-500/10 blur-[140px] rounded-full pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 relative z-10 text-center">
          {/* Live Status Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-amber-300 text-xs font-semibold tracking-wide">
              Accessible AI Legal Aid System • Free 24/7
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="font-serif-legal text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.15]">
            Advoc AI: <span className="text-gradient-gold">Your Legal AI Assistant</span>
          </h1>

          {/* Subheadline */}
          <p className="max-w-3xl mx-auto text-base sm:text-lg md:text-xl text-slate-300 font-normal leading-relaxed mb-8">
            Got a tenancy dispute? Unpaid salary? Land boundary trouble?
            <br className="hidden sm:inline" />
            Ask in plain English or local language. Get clear, structured legal answers with statutory provisions cited.
          </p>

          {/* Feature Badges */}
          <div className="flex flex-wrap justify-center items-center gap-3 mb-10 text-xs text-slate-300">
            <span className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 flex items-center gap-1.5">
              <PiChatCircleTextBold className="w-4 h-4 text-amber-400" />
              Ask Legal Query
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 flex items-center gap-1.5">
              <PiGlobeBold className="w-4 h-4 text-amber-400" />
              Multi-Language
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 flex items-center gap-1.5">
              <PiFileTextBold className="w-4 h-4 text-amber-400" />
              Upload PDFs & OCR
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 flex items-center gap-1.5">
              <PiShieldCheckBold className="w-4 h-4 text-amber-400" />
              100% Free & Private
            </span>
          </div>

          {/* 3. Interactive Hero Chat Input Card (Centerpiece!) */}
          <div className="max-w-3xl mx-auto relative group">
            {/* Outer Gold Border Glow */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-amber-500/30 via-yellow-500/10 to-amber-600/30 blur-lg opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative rounded-2xl p-px overflow-hidden bg-gradient-gold shadow-gold">
              <div className="relative rounded-2xl bg-[#17171c] p-4 md:p-6 text-left">
                {/* Prompt Pills Header */}
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 text-center sm:text-left">
                  Try asking one of these common legal questions:
                </p>

                {/* Prompt Pills */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {samplePromptPills.map((pill, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleStartChat(pill)}
                      className="px-3 py-2 text-xs md:text-sm rounded-xl border border-white/10 hover:border-amber-400/50 text-slate-200 hover:text-amber-300 bg-white/5 hover:bg-white/10 transition-all text-left cursor-pointer"
                    >
                      {pill}
                    </button>
                  ))}
                </div>

                {/* Live Input Form */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleStartChat();
                  }}
                  className="flex items-center gap-2 bg-[#0f0f12] rounded-xl border border-white/10 focus-within:border-amber-400/60 p-2 shadow-inner transition-all"
                >
                  <div className="w-9 h-9 rounded-lg bg-gradient-gold flex items-center justify-center flex-shrink-0 shadow-gold">
                    <PiSparkleBold className="w-5 h-5 text-black" />
                  </div>

                  <input
                    type="text"
                    placeholder="Type your legal question here..."
                    className="flex-grow bg-transparent px-3 py-2 text-sm md:text-base text-white placeholder:text-slate-400 outline-none"
                    value={heroInput}
                    onChange={(e) => setHeroInput(e.target.value)}
                  />

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleStartChat()}
                      title="Upload PDF or document"
                      className="p-2 text-slate-400 hover:text-amber-300 rounded-lg transition-colors cursor-pointer"
                    >
                      <PiPaperclipBold className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStartChat()}
                      title="Voice Input"
                      className="p-2 text-slate-400 hover:text-amber-300 rounded-lg transition-colors cursor-pointer"
                    >
                      <PiMicrophoneBold className="w-5 h-5" />
                    </button>
                    <button
                      type="submit"
                      className="w-9 h-9 rounded-lg bg-gradient-gold flex items-center justify-center shadow-gold hover:opacity-90 active:scale-95 transition-all cursor-pointer flex-shrink-0"
                    >
                      <PiPaperPlaneRightBold className="w-4 h-4 text-black" />
                    </button>
                  </div>
                </form>

                <p className="text-center text-xs text-slate-400 mt-3 font-medium">
                  Free to use. Your conversations are end-to-end private and encrypted.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. "As Seen In / Trusted By" Banner Ticker */}
      <section className="py-8 bg-[#15151a] border-y border-white/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-amber-400/50" />
            <p className="text-center text-amber-400 text-xs font-bold uppercase tracking-[0.2em]">
              Trusted By Advocates, Litigants & Law Students
            </p>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-amber-400/50" />
          </div>

          <div className="flex justify-center items-center flex-wrap gap-8 md:gap-12 opacity-80">
            {trustedLogos.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center font-bold text-xs text-amber-400">
                  {item.label}
                </span>
                <span className="text-xs font-semibold text-slate-300 whitespace-nowrap">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. "Covers Every Area of Law" Grid */}
      <section id="coverage" className="py-20 bg-[#0f0f12]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="font-serif-legal text-3xl md:text-4xl font-bold text-white mb-4">
              Covers Every Area of <span className="text-gradient-gold">Law & Rights</span>
            </h2>
            <p className="text-base md:text-lg text-slate-300 leading-relaxed">
              Whether you are a tenant facing an illegal eviction, an employee with unpaid salary, or a land owner verifying boundary titles, ask Advoc AI.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="gold-glow-card p-6 rounded-2xl transition-all">
              <div className="w-12 h-12 rounded-xl bg-gradient-gold flex items-center justify-center mb-4 shadow-gold">
                <PiScalesBold className="w-6 h-6 text-black" />
              </div>
              <h3 className="font-bold text-lg text-white mb-2">All Statutory Acts</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Tenancy Acts, Employment Law, Criminal Procedure, Land Registration, and Family Acts.
              </p>
            </div>

            <div className="gold-glow-card p-6 rounded-2xl transition-all">
              <div className="w-12 h-12 rounded-xl bg-gradient-gold flex items-center justify-center mb-4 shadow-gold">
                <PiBookOpenTextBold className="w-6 h-6 text-black" />
              </div>
              <h3 className="font-bold text-lg text-white mb-2">Statutory Citations</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Clear explanations accompanied by exact act sections and legal statutory provisions.
              </p>
            </div>

            <div className="gold-glow-card p-6 rounded-2xl transition-all">
              <div className="w-12 h-12 rounded-xl bg-gradient-gold flex items-center justify-center mb-4 shadow-gold">
                <PiShieldCheckBold className="w-6 h-6 text-black" />
              </div>
              <h3 className="font-bold text-lg text-white mb-2">Fully Private</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Your legal documents and conversations stay strictly private between you and Advoc AI.
              </p>
            </div>

            <div className="gold-glow-card p-6 rounded-2xl transition-all">
              <div className="w-12 h-12 rounded-xl bg-gradient-gold flex items-center justify-center mb-4 shadow-gold">
                <PiLightningBold className="w-6 h-6 text-black" />
              </div>
              <h3 className="font-bold text-lg text-white mb-2">Answers in Seconds</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Instant legal guidance and action steps available 24/7 without costly consultation fees.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. "What You Can Do with Advoc AI" (8 Core Tools Grid) */}
      <section id="features" className="py-20 bg-[#141419]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-amber-500/10 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4 border border-amber-500/20">
              Powerful Features
            </span>
            <h2 className="font-serif-legal text-3xl md:text-4xl font-bold text-white mb-4">
              What You Can Do with Advoc AI
            </h2>
            <p className="text-slate-300 text-base md:text-lg">
              Everything included free. From multi-turn legal chat to PDF OCR document analysis.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#1a1a22] border border-white/10 hover:border-amber-400/40 p-6 rounded-2xl transition-all shadow-md">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-4 text-white">
                <PiChatCircleTextBold className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-white mb-2">AI Legal Chat</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Ask about any section or legal situation. Get structured answers with action steps.
              </p>
            </div>

            <div className="bg-[#1a1a22] border border-white/10 hover:border-amber-400/40 p-6 rounded-2xl transition-all shadow-md">
              <div className="w-12 h-12 rounded-xl bg-gradient-gold flex items-center justify-center mb-4 text-black shadow-gold">
                <PiFileTextBold className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-white mb-2">Document OCR</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Upload notices or contracts as PDF or images. Text is extracted and parsed automatically.
              </p>
            </div>

            <div className="bg-[#1a1a22] border border-white/10 hover:border-amber-400/40 p-6 rounded-2xl transition-all shadow-md">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-600 to-yellow-600 flex items-center justify-center mb-4 text-white">
                <PiNotePencilBold className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-white mb-2">Response Letters</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Auto-generate ready-to-send formal objection letters and demand notice templates.
              </p>
            </div>

            <div className="bg-[#1a1a22] border border-white/10 hover:border-amber-400/40 p-6 rounded-2xl transition-all shadow-md">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500 to-amber-700 flex items-center justify-center mb-4 text-white">
                <PiFolderBold className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-white mb-2">Case Law Citations</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Cross-references statutory legal minimums and relevant case procedures.
              </p>
            </div>

            <div className="bg-[#1a1a22] border border-white/10 hover:border-amber-400/40 p-6 rounded-2xl transition-all shadow-md">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-4 text-white">
                <PiLockKeyBold className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-white mb-2">Encrypted History</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Persisted multi-turn conversation memory stored safely for your active session.
              </p>
            </div>

            <div className="bg-[#1a1a22] border border-white/10 hover:border-amber-400/40 p-6 rounded-2xl transition-all shadow-md">
              <div className="w-12 h-12 rounded-xl bg-gradient-gold flex items-center justify-center mb-4 text-black shadow-gold">
                <PiGlobeBold className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-white mb-2">Multi-Language</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Ask in English, Hindi, or plain conversational language to receive legal advice.
              </p>
            </div>

            <div className="bg-[#1a1a22] border border-white/10 hover:border-amber-400/40 p-6 rounded-2xl transition-all shadow-md">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-600 flex items-center justify-center mb-4 text-white">
                <PiMicrophoneBold className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-white mb-2">Voice Input</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Speak your question directly on mobile or desktop without needing to type.
              </p>
            </div>

            <div className="bg-[#1a1a22] border border-white/10 hover:border-amber-400/40 p-6 rounded-2xl transition-all shadow-md">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center mb-4 text-white">
                <PiShieldCheckBold className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-white mb-2">Privacy First</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Your documents are processed securely to generate analysis and are never shared.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. "How It Works" 3-Step Section */}
      <section id="how-it-works" className="py-20 bg-[#0f0f12]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-amber-500/10 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4 border border-amber-500/20">
              Simple 3-Step Process
            </span>
            <h2 className="font-serif-legal text-3xl md:text-4xl font-bold text-white mb-4">
              How Advoc AI Works
            </h2>
            <p className="text-slate-300 text-base md:text-lg">
              No appointments. No legal waiting lists. Works 24/7.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#16161d] border border-white/10 p-8 rounded-2xl text-center relative">
              <div className="w-10 h-10 rounded-full bg-gradient-gold text-black font-bold text-lg flex items-center justify-center mx-auto mb-6 shadow-gold">
                1
              </div>
              <h3 className="font-bold text-xl text-white mb-3">Type or Upload</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Enter your question in plain language or upload a document (PDF notice, contract, or image).
              </p>
            </div>

            <div className="bg-[#16161d] border border-white/10 p-8 rounded-2xl text-center relative">
              <div className="w-10 h-10 rounded-full bg-gradient-gold text-black font-bold text-lg flex items-center justify-center mx-auto mb-6 shadow-gold">
                2
              </div>
              <h3 className="font-bold text-xl text-white mb-3">AI Legal Analysis</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Advoc AI processes document text, checks statutory notice minimums, and identifies red flags.
              </p>
            </div>

            <div className="bg-[#16161d] border border-white/10 p-8 rounded-2xl text-center relative">
              <div className="w-10 h-10 rounded-full bg-gradient-gold text-black font-bold text-lg flex items-center justify-center mx-auto mb-6 shadow-gold">
                3
              </div>
              <h3 className="font-bold text-xl text-white mb-3">Get Action Steps & Letters</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Receive structured legal rights, recommended action steps, and ready-to-send response letters.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Call to Action Banner */}
      <section className="py-20 bg-gradient-to-b from-[#141419] to-[#0f0f12] text-center border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="font-serif-legal text-3xl md:text-5xl font-bold text-white mb-6">
            Get Legal Answers in <span className="text-gradient-gold">Seconds</span>
          </h2>
          <p className="text-slate-300 text-base md:text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of citizens, employees, tenants, and advocates using Advoc AI for accessible legal guidance.
          </p>
          <button
            onClick={() => handleStartChat()}
            className="bg-gradient-gold hover:opacity-95 text-black font-bold text-base px-8 py-4 rounded-xl shadow-gold transition-all active:scale-95 cursor-pointer inline-flex items-center gap-2"
          >
            <span>Launch Advoc AI Assistant Now</span>
            <PiArrowRightBold className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* 9. Footer */}
      <footer id="privacy" className="py-12 bg-[#0a0a0c] border-t border-white/10 text-slate-400 text-sm">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src="/advoc_ai_logo.jpg" alt="Advoc AI" className="w-8 h-8 rounded-lg object-cover" />
            <span className="font-serif-legal font-bold text-white text-lg">Advoc AI</span>
            <span className="text-xs text-slate-500">© 2026 Advoc AI</span>
          </div>

          <p className="text-xs text-slate-500 max-w-lg text-center md:text-right">
            Disclaimer: Advoc AI provides legal information & document analysis for guidance purposes. It does not constitute a formal attorney-client relationship.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
