import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import {
  HiOutlineScale,
  HiOutlineShieldCheck,
  HiOutlineSparkles,
  HiOutlineClipboardCheck,
  HiOutlineCheckCircle,
  HiOutlineExclamationCircle,
  HiOutlineArrowRight,
  HiOutlineDocumentText,
} from "react-icons/hi";
import { PiSpinnerGap } from "react-icons/pi";
import { BACKEND_BASE_URL } from "../../contants";

interface SectionMapping {
  oldSection: string;
  newSection: string;
  offenceTitle: string;
  maxPunishment: string;
  bailable?: string;
  cognizable?: string;
}

interface BailAnalysisResult {
  bailableStatus: "Bailable" | "Non-Bailable";
  cognizableStatus: "Cognizable" | "Non-Cognizable";
  recommendedBailType: string;
  readinessScore: number;
  summary: string;
  sectionMappings: SectionMapping[];
  competentForum: string;
  statutoryGrounds: string[];
  bailConditions: string[];
  documentChecklist: string[];
  analysisSource?: string;
}

interface SampleCase {
  label: string;
  description: string;
  custodyStatus: string;
  applicantCategory: string;
  knownSections: string;
}

const SAMPLE_CASES: SampleCase[] = [
  {
    label: "Online Payment & Cheating Dispute (IPC 420 / BNS 318)",
    description:
      "A client has filed an FIR alleging cheating and non-delivery in an online payment transaction of ₹1,85,000. I have received a police call asking me to appear at the station and fear arrest.",
    custodyStatus: "Not Arrested (Apprehending Arrest)",
    applicantCategory: "General",
    knownSections: "IPC 420, BNS 318",
  },
  {
    label: "Apprehension of Arrest in Matrimonial Dispute (BNS 85 / Sec. 482 BNSS)",
    description:
      "Following a matrimonial dispute, my estranged spouse filed a complaint alleging cruelty and dowry harassment. I am cooperating with mediation and apprehending arrest by local police without prior notice.",
    custodyStatus: "Not Arrested (Apprehending Arrest)",
    applicantCategory: "Woman / Minor / Sick or Infirm (BNSS Sec. 480 Proviso)",
    knownSections: "IPC 498A, BNS 85, BNSS 482",
  },
  {
    label: "Minor Altercation & Simple Hurt (BNS 115 / Bailable)",
    description:
      "During a parking argument with a neighbor, there was a brief scuffle resulting in simple hurt without any weapon. Police have registered a complaint and called me in for questioning.",
    custodyStatus: "Arrested / In Police Custody (< 24 hrs)",
    applicantCategory: "First-Time Offender (BNSS Sec. 479 Relief)",
    knownSections: "IPC 323, BNS 115",
  },
];

const CUSTODY_OPTIONS = [
  "Not Arrested (Apprehending Arrest)",
  "Arrested / In Police Custody (< 24 hrs)",
  "Judicial Custody / Undertrial",
];

const APPLICANT_CATEGORY_OPTIONS = [
  "General",
  "First-Time Offender (BNSS Sec. 479 Relief)",
  "Woman / Minor / Sick or Infirm (BNSS Sec. 480 Proviso)",
];

const REASONING_STEPS = [
  "Mapping legacy IPC/CrPC sections to BNS & BNSS 2023...",
  "Evaluating Cognizable & Bailable Schedule Matrix...",
  "Determining Competent Court Forum & Bail Conditions...",
];

const CaseBailAnalyzer: React.FC = () => {
  const navigate = useNavigate();

  const [description, setDescription] = useState<string>("");
  const [custodyStatus, setCustodyStatus] = useState<string>(CUSTODY_OPTIONS[0]);
  const [applicantCategory, setApplicantCategory] = useState<string>(
    APPLICANT_CATEGORY_OPTIONS[0]
  );
  const [knownSections, setKnownSections] = useState<string>("");

  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [result, setResult] = useState<BailAnalysisResult | null>(null);
  const [checkedDocs, setCheckedDocs] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (!isAnalyzing) return;
    setActiveStep(0);
    const t1 = setTimeout(() => setActiveStep(1), 700);
    const t2 = setTimeout(() => setActiveStep(2), 1400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [isAnalyzing]);

  const applySampleCase = (sample: SampleCase) => {
    setDescription(sample.description);
    setCustodyStatus(sample.custodyStatus);
    setApplicantCategory(sample.applicantCategory);
    setKnownSections(sample.knownSections);
    toast.success("Sample case loaded");
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) {
      toast.error("Please enter an incident or FIR description.");
      return;
    }

    setIsAnalyzing(true);
    setResult(null);
    setCheckedDocs({});

    try {
      const apiOrigin = BACKEND_BASE_URL.replace(/\/api\/v1\/?$/, "");
      const storedUserInfo = localStorage.getItem("userInfo");
      const token = storedUserInfo ? JSON.parse(storedUserInfo).data : null;

      const [response] = await Promise.all([
        axios.post(
          `${apiOrigin}/api/analyze-bail`,
          {
            description: description.trim(),
            custodyStatus,
            applicantCategory,
            knownSections: knownSections.trim(),
          },
          {
            headers: token ? { "x-auth-token": token } : {},
          }
        ),
        new Promise((resolve) => setTimeout(resolve, 1650)),
      ]);

      if (response.data?.success && response.data?.data) {
        setResult(response.data.data);
        toast.success("Bail & BNS eligibility analysis ready");
      } else {
        toast.error("Unable to complete bail analysis.");
      }
    } catch (err) {
      console.error("Bail analyzer request failed:", err);
      toast.error("Failed to analyze bail eligibility. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const toggleDocCheck = (index: number) => {
    setCheckedDocs((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const handleDraftBailApplication = () => {
    if (!result) return;
    const mappedSummary = result.sectionMappings
      .map((m) => `${m.oldSection} -> ${m.newSection} (${m.offenceTitle})`)
      .join("; ");

    const compiledDescription = [
      `Application for ${result.recommendedBailType}`,
      `Custody Status: ${custodyStatus}`,
      `Applicant Category: ${applicantCategory}`,
      `Classification: ${result.bailableStatus} | ${result.cognizableStatus}`,
      `Mapped BNS/BNSS Sections: ${mappedSummary}`,
      `Case Facts / FIR Summary:\n${description.trim()}`,
      `Key Statutory Grounds:\n${result.statutoryGrounds.map((g, i) => `${i + 1}. ${g}`).join("\n")}`,
    ].join("\n\n");

    navigate("/document-generator", {
      state: {
        prefillBailApplication: {
          documentType: "Custom Legal Document",
          recipientName: result.competentForum,
          recipientAddress: "Jurisdictional Criminal Court / Police Station",
          description: compiledDescription,
          resolutionDeadline: "7",
        },
      },
    });
  };

  const score = result ? Math.max(0, Math.min(100, result.readinessScore)) : 0;
  const circleRadius = 42;
  const circleCircumference = 2 * Math.PI * circleRadius;
  const circleOffset = circleCircumference - (score / 100) * circleCircumference;

  const checkedCount = Object.values(checkedDocs).filter(Boolean).length;

  return (
    <div className="max-w-7xl mx-auto pb-12 pt-3 px-1 md:px-4">
      {/* Page Title Header */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 shadow-gold">
            <HiOutlineScale className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-serif-legal font-bold text-white tracking-tight">
              Case &amp; Bail Analyzer
            </h1>
            <p className="text-slate-400 text-xs md:text-sm mt-0.5">
              AI-assisted Indian criminal law assessment grounded in BNS 2023 &amp; BNSS 2023.
            </p>
          </div>
        </div>
        <span className="self-start md:self-auto px-3 py-1 rounded-full bg-[#111113] border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-wide">
          BNS 2023 • BNSS 2023 Matrix
        </span>
      </div>

      {/* Split-Panel Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT PANEL — Case & Custody Input Form */}
        <form
          onSubmit={handleAnalyze}
          className="lg:col-span-5 rounded-2xl bg-[#111113] border border-amber-500/20 p-5 md:p-6 shadow-2xl space-y-5"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <HiOutlineDocumentText className="w-5 h-5 text-amber-400" />
              Case &amp; Custody Input
            </h2>
            <span className="text-[11px] font-medium text-amber-300/80 uppercase tracking-wider">
              BNSS Schedule
            </span>
          </div>

          {/* Try Sample Case Pills */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Try Sample Case
            </label>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_CASES.map((sample) => (
                <button
                  key={sample.label}
                  type="button"
                  onClick={() => applySampleCase(sample)}
                  className="text-left text-xs px-3 py-1.5 rounded-xl bg-[#09090B] border border-amber-500/25 text-amber-200 hover:bg-amber-500/15 hover:border-amber-400 transition-all cursor-pointer"
                >
                  {sample.label}
                </button>
              ))}
            </div>
          </div>

          {/* Incident / FIR Description */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
              Incident / FIR Description *
            </label>
            <textarea
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the FIR allegations, incident facts, police notice, or custody circumstances..."
              className="w-full rounded-xl bg-[#09090B] border border-white/15 focus:border-amber-400 outline-none px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-all resize-y"
            />
          </div>

          {/* Custody Status */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
              Custody Status
            </label>
            <select
              value={custodyStatus}
              onChange={(e) => setCustodyStatus(e.target.value)}
              className="w-full rounded-xl bg-[#09090B] border border-white/15 focus:border-amber-400 outline-none px-3.5 py-2.5 text-sm text-white transition-all"
            >
              {CUSTODY_OPTIONS.map((opt) => (
                <option key={opt} value={opt} className="bg-[#111113] text-white">
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Applicant Category */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
              Applicant Category
            </label>
            <select
              value={applicantCategory}
              onChange={(e) => setApplicantCategory(e.target.value)}
              className="w-full rounded-xl bg-[#09090B] border border-white/15 focus:border-amber-400 outline-none px-3.5 py-2.5 text-sm text-white transition-all"
            >
              {APPLICANT_CATEGORY_OPTIONS.map((opt) => (
                <option key={opt} value={opt} className="bg-[#111113] text-white">
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Optional Known Sections */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
              Known IPC or BNS Sections{" "}
              <span className="text-slate-500 font-normal normal-case">(Optional)</span>
            </label>
            <input
              type="text"
              value={knownSections}
              onChange={(e) => setKnownSections(e.target.value)}
              placeholder="e.g. IPC 420, BNS 318, IPC 498A, CrPC 438"
              className="w-full rounded-xl bg-[#09090B] border border-white/15 focus:border-amber-400 outline-none px-4 py-2.5 text-sm text-white placeholder:text-slate-500 transition-all"
            />
          </div>

          {/* Primary Gold CTA */}
          <button
            type="submit"
            disabled={isAnalyzing}
            className="w-full py-3.5 px-5 rounded-xl bg-gradient-gold text-black font-bold text-sm shadow-gold hover:opacity-95 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            {isAnalyzing ? (
              <>
                <PiSpinnerGap className="w-5 h-5 animate-spin" />
                <span>Analyzing Case &amp; BNSS Eligibility...</span>
              </>
            ) : (
              <>
                <HiOutlineSparkles className="w-5 h-5" />
                <span>Analyze Bail &amp; BNS Eligibility</span>
              </>
            )}
          </button>
        </form>

        {/* RIGHT PANEL — Stepper / Structured AI Bail Intelligence Dashboard */}
        <div className="lg:col-span-7 space-y-5">
          {/* Loading State: Live AI Reasoning Stepper */}
          {isAnalyzing && (
            <div className="rounded-2xl bg-[#111113] border border-amber-500/30 p-6 md:p-8 shadow-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
                  <PiSpinnerGap className="w-6 h-6 animate-spin" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Live AI Legal Reasoning Pipeline
                  </h3>
                  <p className="text-xs text-slate-400">
                    Cross-referencing statutory schedules under BNS 2023 &amp; BNSS 2023
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {REASONING_STEPS.map((stepText, idx) => {
                  const isDone = idx < activeStep;
                  const isCurrent = idx === activeStep;
                  return (
                    <div
                      key={stepText}
                      className={`flex items-center gap-3.5 p-4 rounded-xl border transition-all duration-300 ${
                        isCurrent
                          ? "bg-amber-500/10 border-amber-400/50 text-amber-200"
                          : isDone
                          ? "bg-emerald-950/30 border-emerald-500/30 text-emerald-300"
                          : "bg-[#09090B] border-white/10 text-slate-500"
                      }`}
                    >
                      {isDone ? (
                        <HiOutlineCheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                      ) : isCurrent ? (
                        <PiSpinnerGap className="w-5 h-5 text-amber-400 animate-spin flex-shrink-0" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border border-slate-600 flex-shrink-0" />
                      )}
                      <span className="text-sm font-medium">{stepText}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Initial Empty State */}
          {!isAnalyzing && !result && (
            <div className="rounded-2xl bg-[#111113] border border-white/10 p-8 text-center shadow-xl">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <HiOutlineScale className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                Ready for BNS &amp; BNSS Bail Assessment
              </h3>
              <p className="text-slate-400 text-sm max-w-lg mx-auto leading-relaxed">
                Enter your FIR/incident details or pick a sample case on the left to map old IPC/CrPC sections to BNS &amp; BNSS 2023, compute bail readiness, identify the competent court forum, and prepare your filing checklist.
              </p>
            </div>
          )}

          {/* Structured AI Bail Intelligence Dashboard */}
          {!isAnalyzing && result && (
            <div className="space-y-5">
              {/* 1. Status Badges & Readiness Gauge Card */}
              <div className="rounded-2xl bg-[#111113] border border-amber-500/25 p-5 md:p-6 shadow-2xl">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-3 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold border ${
                          result.bailableStatus === "Bailable"
                            ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/40"
                            : "bg-rose-500/15 text-rose-300 border-rose-500/40"
                        }`}
                      >
                        {result.bailableStatus}
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold border ${
                          result.cognizableStatus === "Cognizable"
                            ? "bg-amber-500/15 text-amber-300 border-amber-500/40"
                            : "bg-sky-500/15 text-sky-300 border-sky-500/40"
                        }`}
                      >
                        {result.cognizableStatus}
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-gradient-gold text-black shadow-gold">
                        {result.recommendedBailType}
                      </span>
                    </div>
                    <p className="text-slate-200 text-sm leading-relaxed">
                      {result.summary}
                    </p>
                  </div>

                  {/* Circular Readiness Gauge */}
                  <div className="flex flex-col items-center justify-center bg-[#09090B] border border-white/10 rounded-2xl px-5 py-4 min-w-[165px]">
                    <div className="relative w-24 h-24 flex items-center justify-center">
                      <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                        <circle
                          cx="50"
                          cy="50"
                          r={circleRadius}
                          stroke="rgba(255,255,255,0.1)"
                          strokeWidth="8"
                          fill="none"
                        />
                        <circle
                          cx="50"
                          cy="50"
                          r={circleRadius}
                          stroke={score >= 70 ? "#10b981" : score >= 45 ? "#f59e0b" : "#f43f5e"}
                          strokeWidth="8"
                          strokeLinecap="round"
                          strokeDasharray={circleCircumference}
                          strokeDashoffset={circleOffset}
                          fill="none"
                        />
                      </svg>
                      <span className="absolute text-xl font-extrabold text-white">
                        {score}%
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-300 mt-1.5 text-center">
                      Bail Readiness
                    </span>
                  </div>
                </div>
              </div>

              {/* 2. IPC -> BNS & CrPC -> BNSS Mapper Card */}
              <div className="rounded-2xl bg-[#111113] border border-white/10 p-5 md:p-6 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <HiOutlineScale className="w-5 h-5 text-amber-400" />
                    IPC → BNS &amp; CrPC → BNSS Statutory Mapper
                  </h3>
                  <span className="text-xs text-slate-400">
                    {result.sectionMappings.length} section{result.sectionMappings.length === 1 ? "" : "s"}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs md:text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-amber-300 uppercase text-[11px] tracking-wider">
                        <th className="py-2.5 pr-3">Old Section</th>
                        <th className="py-2.5 pr-3">New BNS/BNSS 2023</th>
                        <th className="py-2.5 pr-3">Offence Title</th>
                        <th className="py-2.5">Maximum Punishment</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {result.sectionMappings.map((row, idx) => (
                        <tr key={`${row.oldSection}-${idx}`} className="hover:bg-white/[0.02]">
                          <td className="py-3 pr-3 font-mono text-slate-300 whitespace-nowrap">
                            {row.oldSection}
                          </td>
                          <td className="py-3 pr-3 font-mono font-bold text-amber-300 whitespace-nowrap">
                            {row.newSection}
                          </td>
                          <td className="py-3 pr-3 text-white">{row.offenceTitle}</td>
                          <td className="py-3 text-slate-300">{row.maxPunishment}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 3. Jurisdiction & Legal Strategy Card */}
              <div className="rounded-2xl bg-[#111113] border border-white/10 p-5 md:p-6 shadow-xl space-y-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <HiOutlineShieldCheck className="w-5 h-5 text-amber-400" />
                  Jurisdiction &amp; Legal Strategy
                </h3>

                <div className="rounded-xl bg-[#09090B] border border-amber-500/25 p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-300 mb-1">
                    Competent Forum to Approach First
                  </div>
                  <div className="text-sm font-bold text-white">
                    {result.competentForum}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl bg-[#09090B] border border-white/10 p-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2.5">
                      Key Statutory Grounds
                    </h4>
                    <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                      {result.statutoryGrounds.map((ground, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <HiOutlineCheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                          <span>{ground}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl bg-[#09090B] border border-white/10 p-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2.5">
                      Standard Bail Conditions
                    </h4>
                    <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                      {result.bailConditions.map((cond, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <HiOutlineExclamationCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                          <span>{cond}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* 4. Interactive Document Checklist */}
              <div className="rounded-2xl bg-[#111113] border border-white/10 p-5 md:p-6 shadow-xl">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <HiOutlineClipboardCheck className="w-5 h-5 text-amber-400" />
                    Interactive Document Checklist
                  </h3>
                  <span className="text-xs font-semibold text-amber-300">
                    {checkedCount} / {result.documentChecklist.length} Ready
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {result.documentChecklist.map((doc, idx) => {
                    const checked = Boolean(checkedDocs[idx]);
                    return (
                      <label
                        key={idx}
                        className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                          checked
                            ? "bg-emerald-950/25 border-emerald-500/40 text-emerald-200"
                            : "bg-[#09090B] border-white/10 text-slate-300 hover:border-amber-500/30"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleDocCheck(idx)}
                          className="mt-0.5 accent-amber-400 w-4 h-4 cursor-pointer"
                        />
                        <span className={`text-xs leading-relaxed ${checked ? "line-through opacity-80" : ""}`}>
                          {doc}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* 5. Cross-Module Integration CTA */}
              <button
                type="button"
                onClick={handleDraftBailApplication}
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-gold text-black font-bold text-sm shadow-gold hover:opacity-95 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Draft Bail Application in Document Generator</span>
                <HiOutlineArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CaseBailAnalyzer;
