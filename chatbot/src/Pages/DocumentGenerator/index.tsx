import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { BACKEND_BASE_URL } from "../../contants";
import { LegalDocumentType, DocumentFormData } from "../../myTypes";
import {
  HiOutlineDocumentText,
  HiOutlineHome,
  HiOutlineBan,
  HiOutlineCash,
  HiOutlineUserRemove,
  HiOutlineLocationMarker,
  HiOutlineHeart,
  HiOutlineShoppingCart,
  HiOutlineArrowLeft,
  HiOutlinePencilAlt,
  HiOutlineClipboardCopy,
  HiOutlineDownload,
  HiOutlineCheck,
  HiOutlineSparkles,
} from "react-icons/hi";

interface DocTypeConfig {
  type: LegalDocumentType;
  title: string;
  description: string;
  icon: React.ReactNode;
  amountLabel?: string;
  amountPlaceholder?: string;
  isCustom?: boolean;
  tag?: string;
}

const DOCUMENT_TYPES: DocTypeConfig[] = [
  {
    type: "Custom Legal Document",
    title: "Custom Legal Document",
    description: "Describe your own legal issue and generate a formal letter tailored to your specific situation.",
    icon: <HiOutlineSparkles className="w-7 h-7 text-amber-400" />,
    amountLabel: "Amount Involved (optional)",
    amountPlaceholder: "e.g. $1,500 (only if relevant)",
    isCustom: true,
    tag: "Custom",
  },
  {
    type: "Rent Increase Objection Letter",
    title: "Rent Increase Objection Letter",
    description: "Object to unlawful or arbitrary rent hikes without proper statutory notice.",
    icon: <HiOutlineHome className="w-7 h-7 text-indigo-400" />,
    amountLabel: "Current & Proposed Rent Amount",
    amountPlaceholder: "e.g. $1,200 to $1,500 / month",
  },
  {
    type: "Illegal Eviction Complaint",
    title: "Illegal Eviction Complaint",
    description: "Challenge unlawful lockouts, utility disconnections, or threats without a court order.",
    icon: <HiOutlineBan className="w-7 h-7 text-indigo-400" />,
    amountLabel: "Monthly Rent / Damages Amount",
    amountPlaceholder: "e.g. $1,000 / month",
  },
  {
    type: "Unpaid Salary Demand Letter",
    title: "Unpaid Salary Demand Letter",
    description: "Demand overdue wages, compensation, or withheld remuneration from your employer.",
    icon: <HiOutlineCash className="w-7 h-7 text-indigo-400" />,
    amountLabel: "Total Unpaid Salary Amount Owed",
    amountPlaceholder: "e.g. $3,500 overdue wages",
  },
  {
    type: "Wrongful Termination Complaint",
    title: "Wrongful Termination Complaint",
    description: "Contest unfair dismissal, lack of notice, or missing severance pay.",
    icon: <HiOutlineUserRemove className="w-7 h-7 text-indigo-400" />,
    amountLabel: "Monthly Salary / Terminal Dues Owed",
    amountPlaceholder: "e.g. $4,000 severance + notice pay",
  },
  {
    type: "Land Boundary Dispute Application",
    title: "Land Boundary Dispute Application",
    description: "Apply for boundary verification, re-establishment, or cease-and-desist encroachment.",
    icon: <HiOutlineLocationMarker className="w-7 h-7 text-indigo-400" />,
    amountLabel: "Estimated Value / Plot Dimensions",
    amountPlaceholder: "e.g. Plot No. 45B / 0.5 Acres",
  },
  {
    type: "Child Maintenance Application",
    title: "Child Maintenance Application",
    description: "Request financial support for child healthcare, education, and living expenses.",
    icon: <HiOutlineHeart className="w-7 h-7 text-indigo-400" />,
    amountLabel: "Requested Monthly Child Maintenance Amount",
    amountPlaceholder: "e.g. $500 / month for 2 children",
  },
  {
    type: "Consumer Refund Demand Letter",
    title: "Consumer Refund Demand Letter",
    description: "Demand a full refund, repair, or replacement for defective or fraudulent goods/services.",
    icon: <HiOutlineShoppingCart className="w-7 h-7 text-indigo-400" />,
    amountLabel: "Purchase Price / Refund Amount",
    amountPlaceholder: "e.g. $850 transaction amount",
  },
];

const formatLetterToHTML = (text: string): string => {
  if (!text) return "";

  // 1. Remove markdown code fences if present
  let html = text.replace(/```[a-z]*\n?/gi, "").replace(/```/g, "");

  // 2. Escape basic HTML tags to prevent broken structure
  html = html.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  // 3. Convert markdown headers (###, ##, #) to bold section titles
  html = html.replace(/^###\s+(.*$)/gim, '<strong style="font-weight: 700; display: block; margin-top: 12px; margin-bottom: 4px;">$1</strong>');
  html = html.replace(/^##\s+(.*$)/gim, '<strong style="font-weight: 700; display: block; margin-top: 14px; margin-bottom: 6px;">$1</strong>');
  html = html.replace(/^#\s+(.*$)/gim, '<strong style="font-weight: 700; display: block; margin-top: 16px; margin-bottom: 8px;">$1</strong>');

  // 4. Convert **text** and __text__ to <strong>text</strong>
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong style="font-weight: 700;">$1</strong>');
  html = html.replace(/__(.*?)__/g, '<strong style="font-weight: 700;">$1</strong>');

  // 5. Convert *text* and _text_ to <em>text</em>
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
  html = html.replace(/_(.*?)_/g, '<em>$1</em>');

  // 6. Convert bullet points (- item, * item, • item)
  html = html.replace(/^[-*•]\s+(.*$)/gim, '• $1');

  return html;
};

const stripMarkdown = (text: string): string => {
  if (!text) return "";
  return text
    .replace(/```[a-z]*\n?/gi, "")
    .replace(/```/g, "")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/__(.*?)__/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/_(.*?)_/g, "$1")
    .replace(/^#{1,6}\s+/gm, "");
};

const DocumentGenerator: React.FC = () => {
  const location = useLocation();
  const [selectedType, setSelectedType] = useState<DocTypeConfig | null>(null);
  const [formData, setFormData] = useState<DocumentFormData>({
    name: "",
    address: "",
    recipientName: "",
    recipientAddress: "",
    incidentDate: new Date().toISOString().split("T")[0],
    amount: "",
    description: "",
    resolutionDeadline: "14",
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [generatedLetter, setGeneratedLetter] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editedText, setEditedText] = useState<string>("");

  useEffect(() => {
    const state = location.state as {
      prefillBailApplication?: {
        documentType?: LegalDocumentType;
        recipientName?: string;
        recipientAddress?: string;
        description?: string;
        resolutionDeadline?: string;
      };
    } | null;

    const prefill = state?.prefillBailApplication;
    if (prefill) {
      const targetDoc =
        DOCUMENT_TYPES.find((d) => d.type === (prefill.documentType || "Custom Legal Document")) ||
        DOCUMENT_TYPES[0];
      setSelectedType(targetDoc);
      setGeneratedLetter(null);
      setIsEditing(false);
      setFormData((prev) => ({
        ...prev,
        recipientName: prefill.recipientName || prev.recipientName,
        recipientAddress: prefill.recipientAddress || prev.recipientAddress,
        description: prefill.description || prev.description,
        resolutionDeadline: prefill.resolutionDeadline || prev.resolutionDeadline,
      }));
    }
  }, [location.state]);

  const handleSelectDoc = (docConfig: DocTypeConfig) => {
    setSelectedType(docConfig);
    setGeneratedLetter(null);
    setIsEditing(false);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedType) return;

    if (!formData.name.trim() || !formData.recipientName.trim()) {
      toast.error("Please enter both your name and the recipient's name.");
      return;
    }

    if (!formData.description.trim()) {
      toast.error("Please describe your legal issue.");
      return;
    }

    setIsSubmitting(true);
    try {
      const userString = localStorage.getItem("userInfo");
      const user = userString ? JSON.parse(userString) : null;

      const response = await axios.post(`${BACKEND_BASE_URL}/chat/generate-document`, {
        documentType: selectedType.type,
        formData: formData,
        chatId: user?.chatId,
        sender: user ? `${user.firstname} ${user.lastname}` : "Anonymous User",
      });

      if (response.data && response.data.letter) {
        const cleanLetter = stripMarkdown(response.data.letter);
        setGeneratedLetter(cleanLetter);
        setEditedText(cleanLetter);
        toast.success("Formal legal document generated successfully!");
      } else {
        toast.error("Failed to generate document. Please try again.");
      }
    } catch (err) {
      console.error("Error generating document:", err);
      toast.error("An error occurred while contacting the legal document server.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyToClipboard = () => {
    const textToCopy = isEditing ? editedText : generatedLetter || "";
    const cleanCopy = stripMarkdown(textToCopy);
    navigator.clipboard.writeText(cleanCopy);
    toast.success("Copied to clipboard!");
  };

  const handleDownloadPDF = () => {
    const textToPrint = isEditing ? editedText : generatedLetter || "";
    const formattedHTML = formatLetterToHTML(textToPrint);

    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      toast.error("Please allow popups to download/print PDF.");
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${selectedType?.title || "Legal Document"}</title>
          <style>
            @page {
              size: A4;
              margin: 20mm;
            }
            body {
              font-family: 'Times New Roman', Times, serif;
              font-size: 12pt;
              line-height: 1.6;
              color: #111;
              background: #fff;
              padding: 20px;
            }
            .document-body {
              white-space: pre-wrap;
              word-wrap: break-word;
            }
            strong, b {
              font-weight: bold !important;
              color: #000;
            }
            .footer-disclaimer {
              margin-top: 40px;
              padding-top: 15px;
              border-top: 1px solid #ccc;
              font-size: 9pt;
              color: #666;
              font-style: italic;
            }
          </style>
        </head>
        <body>
          <div class="document-body">${formattedHTML}</div>
          <div class="footer-disclaimer">
            This letter was generated by Advoc AI based on general legal information. It is not a substitute for professional legal advice. Consult a licensed advocate for complex matters.
          </div>
          <script>
            window.onload = function() {
              window.print();
              window.onafterprint = function() {
                window.close();
              };
            };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="max-w-6xl mx-auto pb-12 pt-4 px-2 md:px-4">
      {/* 1. DOCUMENT TYPE SELECTION VIEW */}
      {!selectedType && (
        <div>
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400">
                <HiOutlineDocumentText className="w-7 h-7" />
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                Generate a Legal Document
              </h1>
            </div>
            <p className="text-slate-400 text-sm md:text-base ml-12">
              Create a formal letter based on your legal issue with statutory legal citations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {DOCUMENT_TYPES.map((doc) => (
              <div
                key={doc.type}
                onClick={() => handleSelectDoc(doc)}
                className={`group relative bg-[#17171c] hover:bg-[#1c1c24] rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between ${
                  doc.isCustom
                    ? "border-2 border-amber-400/80 shadow-[0_0_22px_rgba(245,158,11,0.25)] hover:border-amber-300"
                    : "border border-white/10 hover:border-indigo-500/50 hover:shadow-[0_0_25px_rgba(99,102,241,0.15)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`p-3 rounded-xl border group-hover:scale-110 transition-transform ${
                        doc.isCustom
                          ? "bg-amber-500/15 border-amber-500/30 text-amber-400"
                          : "bg-indigo-950/60 border-indigo-500/20 group-hover:border-indigo-500/40 text-indigo-400"
                      }`}
                    >
                      {doc.icon}
                    </div>
                    <span
                      className={`text-xs font-mono font-semibold px-2.5 py-1 rounded-full border ${
                        doc.isCustom
                          ? "bg-amber-500/15 text-amber-300 border-amber-500/30"
                          : "bg-indigo-500/10 text-indigo-300 border-indigo-500/20"
                      }`}
                    >
                      {doc.tag || "Formal Letter"}
                    </span>
                  </div>
                  <h3
                    className={`text-lg font-bold transition-colors mb-2 ${
                      doc.isCustom
                        ? "text-amber-200 group-hover:text-amber-300"
                        : "text-white group-hover:text-indigo-300"
                    }`}
                  >
                    {doc.title}
                  </h3>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    {doc.description}
                  </p>
                </div>
                <div
                  className={`mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-semibold ${
                    doc.isCustom
                      ? "text-amber-300 group-hover:text-amber-200"
                      : "text-indigo-400 group-hover:text-indigo-300"
                  }`}
                >
                  <span>Start Drafting</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. DYNAMIC FORM VIEW */}
      {selectedType && !generatedLetter && (
        <div className="max-w-3xl mx-auto">
          <button
            onClick={() => setSelectedType(null)}
            className="flex items-center gap-2 text-slate-400 hover:text-white text-sm font-semibold mb-6 transition-colors cursor-pointer"
          >
            <HiOutlineArrowLeft className="w-4 h-4" /> Back to Document Selection
          </button>

          <div
            className={`bg-[#17171c] rounded-2xl p-6 md:p-8 shadow-2xl border ${
              selectedType.isCustom
                ? "border-amber-500/40 shadow-amber-500/5"
                : "border-white/10"
            }`}
          >
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
              <div
                className={`p-3 rounded-xl border ${
                  selectedType.isCustom
                    ? "bg-amber-500/15 border-amber-500/30 text-amber-400"
                    : "bg-indigo-500/10 border-indigo-500/30 text-indigo-400"
                }`}
              >
                {selectedType.icon}
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-white">
                  {selectedType.title}
                </h2>
                <p className="text-slate-400 text-xs md:text-sm mt-0.5">
                  {selectedType.isCustom
                    ? "Describe your situation in your own words to generate a custom AI legal letter."
                    : "Fill in the details below to generate your legal document."}
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. John Doe"
                    className="w-full bg-[#0d1229] border border-white/15 rounded-lg px-4 py-3 text-sm text-white placeholder:text-slate-500 font-mono focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Your Address *
                  </label>
                  <input
                    type="text"
                    name="address"
                    required
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="e.g. Apartment 4B, Westside Apartments"
                    className="w-full bg-[#0d1229] border border-white/15 rounded-lg px-4 py-3 text-sm text-white placeholder:text-slate-500 font-mono focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Recipient Name (who the letter is addressed to) *
                  </label>
                  <input
                    type="text"
                    name="recipientName"
                    required
                    value={formData.recipientName}
                    onChange={handleInputChange}
                    placeholder="e.g. Acme Property Management / John Smith"
                    className="w-full bg-[#0d1229] border border-white/15 rounded-lg px-4 py-3 text-sm text-white placeholder:text-slate-500 font-mono focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Recipient Address *
                  </label>
                  <input
                    type="text"
                    name="recipientAddress"
                    required
                    value={formData.recipientAddress}
                    onChange={handleInputChange}
                    placeholder="e.g. 100 Main Street, Suite 200"
                    className="w-full bg-[#0d1229] border border-white/15 rounded-lg px-4 py-3 text-sm text-white placeholder:text-slate-500 font-mono focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
              </div>

              {/* Free-text Description Area */}
              <div>
                <label className="block text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  {selectedType.isCustom
                    ? "What is your legal issue? (Describe in your own words) *"
                    : "Description of the Issue *"}
                </label>
                <textarea
                  name="description"
                  required
                  rows={4}
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder={
                    selectedType.isCustom
                      ? "Describe your specific situation in your own words (e.g. 'My neighbor built a boundary wall on my property without permission...')"
                      : "Provide a clear description of the facts, events, or dispute..."
                  }
                  className="w-full bg-[#0d1229] border border-white/15 rounded-lg px-4 py-3 text-sm text-white placeholder:text-slate-500 font-mono focus:outline-none focus:border-indigo-500 transition-colors leading-relaxed resize-y"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    {selectedType.isCustom
                      ? "Relevant Date(s) (if applicable) *"
                      : "Date of Incident / Notice *"}
                  </label>
                  <input
                    type="text"
                    name="incidentDate"
                    required
                    value={formData.incidentDate}
                    onChange={handleInputChange}
                    placeholder="e.g. October 1, 2024"
                    className="w-full bg-[#0d1229] border border-white/15 rounded-lg px-4 py-3 text-sm text-white placeholder:text-slate-500 font-mono focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    {selectedType.amountLabel || "Amount Involved (optional)"}
                  </label>
                  <input
                    type="text"
                    name="amount"
                    value={formData.amount}
                    onChange={handleInputChange}
                    placeholder={selectedType.amountPlaceholder || "e.g. $1,500 (only if relevant)"}
                    className="w-full bg-[#0d1229] border border-white/15 rounded-lg px-4 py-3 text-sm text-white placeholder:text-slate-500 font-mono focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Desired Outcome / Deadline (Days)
                </label>
                <input
                  type="number"
                  name="resolutionDeadline"
                  min={1}
                  max={90}
                  value={formData.resolutionDeadline}
                  onChange={handleInputChange}
                  placeholder="14"
                  className="w-full bg-[#0d1229] border border-white/15 rounded-lg px-4 py-3 text-sm text-white placeholder:text-slate-500 font-mono focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full font-bold py-3.5 px-6 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                    selectedType.isCustom
                      ? "bg-amber-500 hover:bg-amber-400 text-black shadow-amber-500/20"
                      : "bg-[#6366f1] hover:bg-[#5254e0] text-white"
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Drafting Custom Legal Letter with AI...</span>
                    </>
                  ) : (
                    <>
                      <HiOutlineDocumentText className="w-5 h-5" />
                      <span>
                        {selectedType.isCustom
                          ? "Generate Custom Legal Document"
                          : "Generate Formal Legal Document"}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3. OUTPUT & PREVIEW SCREEN */}
      {selectedType && generatedLetter && (
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => setGeneratedLetter(null)}
              className="flex items-center gap-2 text-slate-400 hover:text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <HiOutlineArrowLeft className="w-4 h-4" /> Edit Form Inputs
            </button>
            <span
              className={`text-xs font-mono border px-3 py-1 rounded-full font-bold ${
                selectedType.isCustom
                  ? "text-amber-300 bg-amber-500/10 border-amber-500/30"
                  : "text-indigo-400 bg-indigo-500/10 border-indigo-500/30"
              }`}
            >
              ✓ Ready for Review & Printing
            </span>
          </div>

          {/* Printable White Paper Preview Card */}
          <div className="bg-white text-slate-900 font-serif p-8 md:p-12 rounded-2xl shadow-2xl border border-slate-200 min-h-[500px] leading-relaxed transition-all">
            {isEditing ? (
              <textarea
                value={editedText}
                onChange={(e) => setEditedText(e.target.value)}
                rows={22}
                className="w-full p-4 border border-indigo-300 rounded-lg font-serif text-slate-900 bg-indigo-50/30 focus:outline-none focus:ring-2 focus:ring-indigo-500 leading-relaxed text-sm md:text-base resize-y"
              />
            ) : (
              <div
                className="whitespace-pre-wrap text-sm md:text-base text-slate-900 selection:bg-indigo-100"
                dangerouslySetInnerHTML={{ __html: formatLetterToHTML(editedText) }}
              />
            )}
          </div>

          {/* Action Toolbar */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 bg-[#17171c] border border-white/10 rounded-2xl p-4 md:p-6 shadow-xl">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className={`py-2.5 px-5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-all cursor-pointer ${
                  isEditing
                    ? "bg-amber-500 text-black shadow-md font-bold"
                    : "border border-white/20 hover:border-white/40 text-slate-200"
                }`}
              >
                {isEditing ? (
                  <>
                    <HiOutlineCheck className="w-4 h-4" />
                    <span>Save Edits</span>
                  </>
                ) : (
                  <>
                    <HiOutlinePencilAlt className="w-4 h-4" />
                    <span>Edit Letter</span>
                  </>
                )}
              </button>

              <button
                onClick={handleCopyToClipboard}
                className="border border-white/20 hover:border-amber-400 text-slate-200 hover:text-amber-300 py-2.5 px-5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer"
              >
                <HiOutlineClipboardCopy className="w-4 h-4" />
                <span>Copy to Clipboard</span>
              </button>
            </div>

            <div>
              <button
                onClick={handleDownloadPDF}
                className="bg-[#6366f1] hover:bg-[#5254e0] text-white font-bold py-2.5 px-6 rounded-xl text-sm flex items-center gap-2 shadow-lg transition-all cursor-pointer"
              >
                <HiOutlineDownload className="w-4 h-4" />
                <span>Download as PDF / Print</span>
              </button>
            </div>
          </div>

          {/* Small Footer Disclaimer */}
          <div className="mt-6 text-center text-slate-500 text-xs px-4">
            <p className="italic">
              This letter was generated by Advoc AI based on general legal information. It is not a substitute for professional legal advice. Consult a licensed advocate for complex matters.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default DocumentGenerator;
