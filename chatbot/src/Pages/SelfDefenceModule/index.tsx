import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  HiOutlineShieldCheck,
  HiOutlineScale,
  HiOutlineExclamation,
  HiOutlineHome,
  HiOutlineClipboardCheck,
  HiOutlineChevronDown,
  HiOutlineChevronUp,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
  HiOutlineArrowRight,
  HiOutlineBookOpen,
} from "react-icons/hi";
import { User } from "../../myTypes";

interface Lesson {
  id: number;
  number: string;
  title: string;
  sectionTag: string;
  summary: string;
  detail: string;
  bullets: string[];
  icon: React.ReactNode;
  isWarning?: boolean;
}

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const lessonsData: Lesson[] = [
  {
    id: 1,
    number: "Lesson 1",
    title: "What is the Right to Private Defence?",
    sectionTag: "BNS Section 34 & 35",
    summary:
      "Indian law allows every citizen to use reasonable force to protect themselves, others, or property against an unlawful attack when state protection is not immediately accessible.",
    detail:
      "Under Bharatiya Nyaya Sanhita 2023 (Sections 34–44, formerly IPC Sections 96–106), nothing is an offence which is done in the exercise of the right of private defence. This statutory right empowers individuals to defend their body and property from imminent danger when police assistance is out of reach.",
    bullets: [
      "Every individual possesses an inherent statutory right to defend their own body and property.",
      "The right extends to defending any other person from an unlawful physical attack.",
      "Acts performed lawfully in self-defence do not constitute criminal offences.",
    ],
    icon: <HiOutlineShieldCheck className="w-6 h-6 text-indigo-400" />,
  },
  {
    id: 2,
    number: "Lesson 2",
    title: "The Proportionality Rule (Mandatory Safety Warning)",
    sectionTag: "BNS Section 37",
    summary:
      "The force used in self-defence MUST match the level of threat faced; using excessive or deadly force against a minor threat can turn a victim into an accused offender under the law.",
    detail:
      "CRITICAL MANDATORY RULE: Under BNS Section 37, the right of private defence in no case extends to the inflicting of more harm than it is necessary to inflict for the purpose of defence. The force used must be strictly proportionate to the imminent danger.",
    bullets: [
      "⚠️ Force must strictly match the threat level faced — excessive force renders defence invalid.",
      "Deadly force is legally permissible ONLY against threats of death, grievous hurt, or rape.",
      "Using a deadly weapon against a minor unarmed assault transforms the victim into an accused offender.",
    ],
    icon: <HiOutlineExclamation className="w-6 h-6 text-amber-400" />,
    isWarning: true,
  },
  {
    id: 3,
    number: "Lesson 3",
    title: "When the Right Does NOT Apply",
    sectionTag: "BNS Section 38",
    summary:
      "Private defence only covers the duration of an ongoing attack — it does NOT permit retaliation, revenge, or force after the threat or danger has ended.",
    detail:
      "The right of private defence commences as soon as a reasonable apprehension of danger arises and continues ONLY as long as such apprehension of danger continues. Retaliation after the threat has ceased is strictly prohibited and constitutes a separate criminal offence.",
    bullets: [
      "The right terminates immediately when the attacker ceases the assault or turns to flee.",
      "Retaliating after danger has passed is treated as an unlawful revenge assault.",
      "No right of private defence exists against lawful acts performed by public servants.",
    ],
    icon: <HiOutlineScale className="w-6 h-6 text-indigo-400" />,
  },
  {
    id: 4,
    number: "Lesson 4",
    title: "Defence of Property",
    sectionTag: "BNS Section 41",
    summary:
      "You are legally permitted to use reasonable force to protect your property or another person's property against theft, robbery, criminal trespass, or mischief.",
    detail:
      "BNS Section 41 extends the right of private defence of property to protect against theft, robbery, mischief, or criminal trespass. However, the force applied must remain strictly reasonable and must cease once the property is secured or the trespasser retreats.",
    bullets: [
      "Covers protection of land, houses, and personal movable property.",
      "Permits reasonable force to prevent theft, robbery, or illegal house-trespass.",
      "Force must immediately cease once the property is recovered or threat ends.",
    ],
    icon: <HiOutlineHome className="w-6 h-6 text-indigo-400" />,
  },
  {
    id: 5,
    number: "Lesson 5",
    title: "What To Do After Defending Yourself",
    sectionTag: "BNS Section 44",
    summary:
      "Stop applying force immediately when danger passes, report the incident to police right away (FIR/OB entry), preserve evidence, and consult a lawyer before giving detailed statements.",
    detail:
      "Executing self-defence creates a legal obligation to inform law enforcement immediately. Reporting prompt facts to police establishes that you acted lawfully in self-defence before counter-allegations are filed by the opposing party.",
    bullets: [
      "Cease all physical force the instant the threat or attack stops.",
      "Report immediately to the nearest police station to obtain an official FIR or OB entry.",
      "Preserve physical evidence, medical records, photos of injuries, and witness contacts.",
      "Consult a criminal lawyer before submitting detailed written statements to police.",
    ],
    icon: <HiOutlineClipboardCheck className="w-6 h-6 text-indigo-400" />,
  },
];

const quizQuestionsData: QuizQuestion[] = [
  {
    id: 1,
    question: "When does the legal right to private defence apply?",
    options: [
      "A) Only while an unlawful attack or imminent threat is currently ongoing.",
      "B) Anytime, including hours after the attacker has walked away.",
      "C) Whenever you feel like punishing someone for insulting you verbally.",
      "D) Only if you obtain written permission from local authorities beforehand.",
    ],
    correctIndex: 0,
    explanation:
      "Correct! Private defence is strictly preventive, not punitive. Under BNS Section 38, it exists only while the threat of bodily harm or property damage is actively ongoing.",
  },
  {
    id: 2,
    question: "What is the 'Proportionality Rule' in self-defence?",
    options: [
      "A) You can use maximum deadly force regardless of how minor the threat is.",
      "B) The force used must match the threat level; using excessive force can make you legally liable.",
      "C) You must pay the attacker financial compensation before defending yourself.",
      "D) Both parties must agree on equal weapon usage before fighting.",
    ],
    correctIndex: 1,
    explanation:
      "Correct! Under BNS Section 37, the force used in self-defence must strictly match the threat faced. Inflicting more harm than necessary turns a victim into an accused offender under criminal law.",
  },
  {
    id: 3,
    question: "Can you hit an attacker after they have stopped fighting and are running away?",
    options: [
      "A) Yes, you have a legal right to retaliate and get revenge.",
      "B) No, private defence ends the instant the threat stops; retaliating after danger passes is a separate offence.",
      "C) Yes, provided you inform your friends first.",
      "D) Yes, if they stole something small from you earlier.",
    ],
    correctIndex: 1,
    explanation:
      "Correct! Private defence terminates immediately when the danger passes or the attacker flees. Striking an attacker while they retreat is treated as an unlawful retaliatory assault.",
  },
  {
    id: 4,
    question: "What should be your very first action after successfully defending yourself?",
    options: [
      "A) Hide at home and pretend nothing happened.",
      "B) Stop applying force immediately, ensure safety, and report the incident to the police (FIR/OB) right away.",
      "C) Post about it on social media without informing police or a legal advocate.",
      "D) Challenge the attacker to a second round of fighting.",
    ],
    correctIndex: 1,
    explanation:
      "Correct! Reporting the incident to the nearest police station immediately and obtaining an FIR/OB entry ensures your account of private defence is officially recorded and protects you legally.",
  },
];

const SelfDefenceModule: React.FC = () => {
  const navigate = useNavigate();
  const userString = localStorage.getItem("userInfo");
  const user: User | null = userString ? JSON.parse(userString) : null;

  // Track expanded lesson cards (Lesson 2 open by default for safety prominence)
  const [expandedLessons, setExpandedLessons] = useState<number[]>([1, 2]);

  // Quiz state
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({});

  const toggleLesson = (id: number) => {
    setExpandedLessons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectOption = (questionId: number, optionIdx: number) => {
    if (selectedAnswers[questionId] !== undefined) return; // Prevent changing after selection
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const calculateScore = () => {
    let score = 0;
    quizQuestionsData.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        score++;
      }
    });
    return score;
  };

  const handleNavigateToChat = () => {
    const promptText = "I have a question about self-defence rights and legal limits.";
    sessionStorage.setItem("pending_initial_query", promptText);
    const chatId = user && user.chatId ? user.chatId : "";
    navigate(`/chat/${chatId}`);
  };

  const answeredCount = Object.keys(selectedAnswers).length;
  const isQuizCompleted = answeredCount === quizQuestionsData.length;

  return (
    <div className="max-w-5xl mx-auto py-4 px-2 md:px-4 space-y-8 text-slate-100 font-sans">
      {/* Module Banner / Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#171720] via-[#1c1b29] to-[#12121c] p-6 md:p-8 border border-indigo-500/30 shadow-2xl">
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
              <HiOutlineBookOpen className="w-4 h-4 text-indigo-400" />
              <span>Legal Learning Module</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Self-Defence & Private Defence Rights
            </h1>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              Understand statutory protections, legal boundaries, and the mandatory{" "}
              <strong className="text-amber-300 font-semibold">Proportionality Rule</strong> under
              Bharatiya Nyaya Sanhita 2023 (Sections 34–44 / IPC 96–106).
            </p>
          </div>
          <div className="flex flex-col items-center md:items-end gap-2 flex-shrink-0">
            <div className="w-16 h-16 rounded-2xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center shadow-indigo-500/10 shadow-lg">
              <HiOutlineShieldCheck className="w-10 h-10 text-indigo-400" />
            </div>
            <span className="text-xs text-indigo-300 font-mono font-medium">BNS 2023 Sec 34–44</span>
          </div>
        </div>
      </div>

      {/* Mandatory Safety Alert Callout */}
      <div className="p-4 md:p-5 rounded-2xl bg-amber-500/10 border border-amber-500/40 text-amber-200 text-sm leading-relaxed flex items-start gap-3 shadow-lg">
        <HiOutlineExclamation className="w-6 h-6 text-amber-400 flex-shrink-0 mt-0.5" />
        <div>
          <strong className="text-amber-300 font-bold block mb-1 uppercase tracking-wider text-xs">
            CRITICAL LEGAL MANDATE — THE PROPORTIONALITY RULE
          </strong>
          Private defence is strictly preventive, not retaliatory. The force used MUST match the level of threat. Using excessive or deadly force against a non-lethal threat renders private defence invalid and can turn a victim into an accused offender under the law.
        </div>
      </div>

      {/* Structured Lessons Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <HiOutlineShieldCheck className="w-6 h-6 text-indigo-400" />
            <span>Structured Lessons (5 Modules)</span>
          </h2>
          <span className="text-xs text-slate-400 font-medium">
            Click card to expand / collapse
          </span>
        </div>

        {lessonsData.map((lesson) => {
          const isExpanded = expandedLessons.includes(lesson.id);

          return (
            <div
              key={lesson.id}
              className={`rounded-2xl transition-all duration-300 overflow-hidden border ${
                lesson.isWarning
                  ? "bg-[#1a1714] border-amber-500/40 hover:border-amber-500/60 shadow-amber-500/5 shadow-lg"
                  : "bg-[#17171c] border-white/10 hover:border-indigo-500/40 shadow-xl"
              }`}
            >
              {/* Card Header (Always Visible) */}
              <button
                onClick={() => toggleLesson(lesson.id)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      lesson.isWarning
                        ? "bg-amber-500/15 border border-amber-500/30"
                        : "bg-indigo-600/15 border border-indigo-500/30"
                    }`}
                  >
                    {lesson.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5 mb-1">
                      <span className="text-xs font-mono font-bold text-indigo-300 uppercase tracking-wider">
                        {lesson.number}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-amber-300 font-mono text-[11px] font-semibold">
                        {lesson.sectionTag}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white leading-snug">
                      {lesson.title}
                    </h3>
                  </div>
                </div>
                <div className="text-slate-400 p-2 rounded-lg bg-white/5 flex-shrink-0">
                  {isExpanded ? (
                    <HiOutlineChevronUp className="w-5 h-5 text-indigo-400" />
                  ) : (
                    <HiOutlineChevronDown className="w-5 h-5 text-slate-400" />
                  )}
                </div>
              </button>

              {/* Card Body (Expandable) */}
              {isExpanded && (
                <div className="px-5 pb-6 pt-2 border-t border-white/5 space-y-4 text-slate-200 text-sm leading-relaxed">
                  <p className="font-medium text-slate-100 bg-white/5 p-3.5 rounded-xl border border-white/5">
                    {lesson.summary}
                  </p>

                  <p className="text-slate-300">{lesson.detail}</p>

                  {/* Bullet points */}
                  <div className="space-y-2 pt-2">
                    <strong className="text-xs font-semibold uppercase tracking-wider text-indigo-300 block">
                      Key Takeaways:
                    </strong>
                    <ul className="space-y-2">
                      {lesson.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5 pl-1">
                          <span className="text-indigo-400 font-bold mt-0.5">•</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Interactive Knowledge Check Quiz */}
      <div className="rounded-3xl bg-[#17171c] border border-indigo-500/30 p-6 md:p-8 space-y-6 shadow-2xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-2">
              <HiOutlineScale className="w-4 h-4 text-indigo-400" />
              <span>Interactive Knowledge Check</span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-white">
              Test Your Self-Defence Legal Knowledge
            </h2>
            <p className="text-slate-300 text-sm mt-1">
              Select an answer for each question below to view immediate statutory explanations.
            </p>
          </div>

          {/* Progress / Score Badge */}
          <div className="flex items-center gap-3 bg-[#0d0d12] px-4 py-2.5 rounded-2xl border border-indigo-500/30">
            <span className="text-xs text-slate-400 font-medium">Completed:</span>
            <span className="font-mono text-sm font-bold text-indigo-300">
              {answeredCount} / {quizQuestionsData.length}
            </span>
          </div>
        </div>

        {/* Quiz Questions List */}
        <div className="space-y-6">
          {quizQuestionsData.map((q, qIdx) => {
            const selectedOpt = selectedAnswers[q.id];
            const isAnswered = selectedOpt !== undefined;

            return (
              <div
                key={q.id}
                className="p-5 rounded-2xl bg-[#0f0f14] border border-white/10 space-y-4 shadow-md"
              >
                <h3 className="font-bold text-white text-base leading-snug flex items-start gap-2.5">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold flex items-center justify-center mt-0.5 border border-indigo-500/30">
                    {qIdx + 1}
                  </span>
                  <span>{q.question}</span>
                </h3>

                {/* Options List */}
                <div className="space-y-2.5 pt-1">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = selectedOpt === optIdx;
                    const isCorrect = optIdx === q.correctIndex;

                    let buttonStyle =
                      "bg-[#17171f] border-white/10 text-slate-200 hover:bg-[#20202b] hover:border-indigo-500/30";

                    if (isAnswered) {
                      if (isCorrect) {
                        buttonStyle =
                          "bg-indigo-950/60 border-2 border-indigo-500 text-indigo-200 shadow-indigo-500/20 font-semibold";
                      } else if (isSelected && !isCorrect) {
                        buttonStyle =
                          "bg-rose-950/50 border-2 border-rose-500/70 text-rose-300 font-semibold";
                      } else {
                        buttonStyle = "bg-[#121217] border-white/5 text-slate-500 opacity-60";
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        onClick={() => handleSelectOption(q.id, optIdx)}
                        disabled={isAnswered}
                        className={`w-full p-3.5 rounded-xl border text-left text-sm transition-all duration-200 flex items-center justify-between gap-3 ${buttonStyle} ${
                          !isAnswered ? "cursor-pointer" : "cursor-default"
                        }`}
                      >
                        <span className="flex-grow">{opt}</span>
                        {isAnswered && isCorrect && (
                          <HiOutlineCheckCircle className="w-5 h-5 text-indigo-400 flex-shrink-0" />
                        )}
                        {isAnswered && isSelected && !isCorrect && (
                          <HiOutlineXCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation Box (Revealed after selecting an answer) */}
                {isAnswered && (
                  <div
                    className={`mt-4 p-4 rounded-xl text-sm leading-relaxed border flex items-start gap-3 ${
                      selectedOpt === q.correctIndex
                        ? "bg-indigo-950/40 border-indigo-500/40 text-indigo-200"
                        : "bg-rose-950/30 border-rose-500/30 text-rose-200"
                    }`}
                  >
                    {selectedOpt === q.correctIndex ? (
                      <HiOutlineCheckCircle className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
                    ) : (
                      <HiOutlineXCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
                    )}
                    <div>
                      <strong className="block font-bold mb-1">
                        {selectedOpt === q.correctIndex
                          ? "✓ Correct Answer!"
                          : "✕ Incorrect Choice"}
                      </strong>
                      <p>{q.explanation}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quiz Summary Result */}
        {isQuizCompleted && (
          <div className="p-5 rounded-2xl bg-indigo-950/50 border border-indigo-500/50 text-center space-y-2 animate-fade-in shadow-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 font-mono text-xs font-bold uppercase tracking-wider">
              Quiz Completed
            </div>
            <h3 className="text-xl font-bold text-white">
              Your Score: {calculateScore()} / {quizQuestionsData.length}
            </h3>
            <p className="text-sm text-indigo-200">
              {calculateScore() === quizQuestionsData.length
                ? "🎉 Excellent! You have a complete understanding of statutory self-defence limits and the Proportionality Rule."
                : "Good effort! Review the lesson cards above to reinforce your understanding of the Proportionality Rule."}
            </p>
          </div>
        )}
      </div>

      {/* Ask Follow-Up Connection Button */}
      <div className="rounded-3xl bg-gradient-to-r from-[#171725] via-[#1a172a] to-[#12121e] p-6 md:p-8 border border-indigo-500/40 text-center space-y-4 shadow-2xl">
        <h3 className="text-xl font-bold text-white">
          Have a specific self-defence scenario or situation?
        </h3>
        <p className="text-slate-300 text-sm max-w-xl mx-auto">
          Get immediate, tailored statutory analysis and response guidance directly from the Advoc AI Chat Assistant.
        </p>
        <button
          onClick={handleNavigateToChat}
          className="inline-flex items-center gap-3 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-indigo-500/30 shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          <span>Have a specific situation? Ask the Chat Assistant</span>
          <HiOutlineArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default SelfDefenceModule;
