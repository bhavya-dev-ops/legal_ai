const STATUTORY_MAPPINGS = [
  {
    key: "IPC_420",
    aliases: ["ipc 420", "420 ipc", "bns 318", "318 bns", "318(4)", "cheating", "online payment", "cyber fraud", "upi fraud", "scam"],
    oldSection: "IPC Sec. 420",
    newSection: "BNS Sec. 318(4)",
    offenceTitle: "Cheating and dishonestly inducing delivery of property",
    maxPunishment: "Up to 7 years imprisonment & fine",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    maxYears: 7,
    kind: "substantive",
  },
  {
    key: "IPC_498A",
    aliases: ["ipc 498a", "498a", "bns 85", "85 bns", "matrimonial", "dowry harassment", "husband cruelty", "cruelty by husband"],
    oldSection: "IPC Sec. 498A",
    newSection: "BNS Sec. 85",
    offenceTitle: "Husband or relative of husband subjecting woman to cruelty",
    maxPunishment: "Up to 3 years imprisonment & fine",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    maxYears: 3,
    kind: "substantive",
  },
  {
    key: "IPC_323",
    aliases: ["ipc 323", "323 ipc", "bns 115", "115 bns", "115(2)", "simple hurt", "minor altercation", "slap", "scuffle"],
    oldSection: "IPC Sec. 323",
    newSection: "BNS Sec. 115(2)",
    offenceTitle: "Voluntarily causing hurt",
    maxPunishment: "Up to 1 year imprisonment or fine up to ₹10,000, or both",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    maxYears: 1,
    kind: "substantive",
  },
  {
    key: "IPC_506",
    aliases: ["ipc 506", "506 ipc", "bns 351", "351 bns", "criminal intimidation", "threatened to kill", "threat"],
    oldSection: "IPC Sec. 506",
    newSection: "BNS Sec. 351(2)/(3)",
    offenceTitle: "Criminal intimidation",
    maxPunishment: "Up to 2 years (up to 7 years if threat of death/grievous hurt)",
    bailable: "Bailable (Part I) / Non-Bailable (Part II)",
    cognizable: "Non-Cognizable",
    maxYears: 7,
    kind: "substantive",
  },
  {
    key: "IPC_302",
    aliases: ["ipc 302", "302 ipc", "bns 103", "103 bns", "murder", "homicide"],
    oldSection: "IPC Sec. 302",
    newSection: "BNS Sec. 103(1)",
    offenceTitle: "Punishment for murder",
    maxPunishment: "Death or imprisonment for life, and fine",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    maxYears: 99,
    kind: "substantive",
  },
  {
    key: "IPC_376",
    aliases: ["ipc 376", "376 ipc", "bns 64", "64 bns", "bns 65", "65 bns", "rape", "sexual assault"],
    oldSection: "IPC Sec. 376",
    newSection: "BNS Sec. 64 / 65",
    offenceTitle: "Punishment for rape / sexual assault",
    maxPunishment: "Rigorous imprisonment 10 years to life (or death in aggravated cases) & fine",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    maxYears: 99,
    kind: "substantive",
  },
  {
    key: "IPC_307",
    aliases: ["ipc 307", "307 ipc", "bns 109", "109 bns", "attempt to murder"],
    oldSection: "IPC Sec. 307",
    newSection: "BNS Sec. 109",
    offenceTitle: "Attempt to murder",
    maxPunishment: "Up to 10 years (or life if hurt is caused) & fine",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    maxYears: 10,
    kind: "substantive",
  },
  {
    key: "IPC_379",
    aliases: ["ipc 379", "379 ipc", "bns 303", "303 bns", "theft", "stolen"],
    oldSection: "IPC Sec. 379",
    newSection: "BNS Sec. 303(2)",
    offenceTitle: "Punishment for theft",
    maxPunishment: "Up to 3 years imprisonment, or fine, or both",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    maxYears: 3,
    kind: "substantive",
  },
  {
    key: "IPC_406",
    aliases: ["ipc 406", "406 ipc", "bns 316", "316 bns", "breach of trust", "misappropriation"],
    oldSection: "IPC Sec. 406",
    newSection: "BNS Sec. 316(2)",
    offenceTitle: "Criminal breach of trust",
    maxPunishment: "Up to 5 years imprisonment, or fine, or both",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    maxYears: 5,
    kind: "substantive",
  },
  {
    key: "IPC_354",
    aliases: ["ipc 354", "354 ipc", "bns 74", "74 bns", "outrage modesty", "molestation"],
    oldSection: "IPC Sec. 354",
    newSection: "BNS Sec. 74",
    offenceTitle: "Assault or criminal force to woman with intent to outrage her modesty",
    maxPunishment: "1 to 5 years imprisonment & fine",
    bailable: "Non-Bailable",
    cognizable: "Cognizable",
    maxYears: 5,
    kind: "substantive",
  },
  {
    key: "IPC_504",
    aliases: ["ipc 504", "504 ipc", "bns 352", "352 bns", "intentional insult", "verbal abuse"],
    oldSection: "IPC Sec. 504",
    newSection: "BNS Sec. 352",
    offenceTitle: "Intentional insult with intent to provoke breach of peace",
    maxPunishment: "Up to 2 years imprisonment, or fine, or both",
    bailable: "Bailable",
    cognizable: "Non-Cognizable",
    maxYears: 2,
    kind: "substantive",
  },
];

const PROCEDURAL_MAPPINGS = {
  BNSS_478: {
    oldSection: "CrPC Sec. 436",
    newSection: "BNSS Sec. 478",
    offenceTitle: "Bail in bailable offences (Bail as a matter of right)",
    maxPunishment: "Procedural right — Police / Magistrate must grant bail",
  },
  BNSS_480: {
    oldSection: "CrPC Sec. 437",
    newSection: "BNSS Sec. 480",
    offenceTitle: "Regular bail in non-bailable offences before Magistrate",
    maxPunishment: "Procedural — Includes Proviso for woman, minor (<16), sick/infirm",
  },
  BNSS_482: {
    oldSection: "CrPC Sec. 438",
    newSection: "BNSS Sec. 482",
    offenceTitle: "Direction for grant of bail to person apprehending arrest (Anticipatory Bail)",
    maxPunishment: "Procedural — Filed before Court of Session or High Court",
  },
  BNSS_483: {
    oldSection: "CrPC Sec. 439",
    newSection: "BNSS Sec. 483",
    offenceTitle: "Special powers of High Court or Court of Session regarding regular bail",
    maxPunishment: "Procedural — Sessions Court / High Court jurisdiction",
  },
  BNSS_187: {
    oldSection: "CrPC Sec. 167(2)",
    newSection: "BNSS Sec. 187(3)",
    offenceTitle: "Default / Statutory Bail if investigation exceeds 60 or 90 days",
    maxPunishment: "Procedural — Indefeasible right on expiry of statutory custody period",
  },
  BNSS_479: {
    oldSection: "CrPC Sec. 436A",
    newSection: "BNSS Sec. 479",
    offenceTitle: "Maximum detention period for undertrial prisoners",
    maxPunishment: "Procedural — Release on bond after 1/3rd (first-time offender) or 1/2 max term",
  },
};

function findMatchedStatutoryEntries(description = "", knownSections = "") {
  const combined = `${knownSections} ${description}`.toLowerCase();
  const matched = [];
  const seenKeys = new Set();

  for (const entry of STATUTORY_MAPPINGS) {
    const isMatch = entry.aliases.some((alias) => {
      const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return new RegExp(`\\b${escaped}\\b`, "i").test(combined);
    });
    if (isMatch && !seenKeys.has(entry.key)) {
      seenKeys.add(entry.key);
      matched.push(entry);
    }
  }

  // Detect explicit procedural sections if mentioned
  const proceduralKeys = [];
  if (/\b(crpc\s*436|436\s*crpc|bnss\s*478|478\s*bnss)\b/i.test(combined)) proceduralKeys.push("BNSS_478");
  if (/\b(crpc\s*437|437\s*crpc|bnss\s*480|480\s*bnss)\b/i.test(combined)) proceduralKeys.push("BNSS_480");
  if (/\b(crpc\s*438|438\s*crpc|bnss\s*482|482\s*bnss)\b/i.test(combined)) proceduralKeys.push("BNSS_482");
  if (/\b(crpc\s*439|439\s*crpc|bnss\s*483|483\s*bnss)\b/i.test(combined)) proceduralKeys.push("BNSS_483");
  if (/\b(167\(2\)|187\(3\)|default bail)\b/i.test(combined)) proceduralKeys.push("BNSS_187");
  if (/\b(436a|bnss\s*479|479\s*bnss)\b/i.test(combined)) proceduralKeys.push("BNSS_479");

  return { substantive: matched, proceduralKeys };
}

function buildDeterministicBailAnalysis({ description, custodyStatus, applicantCategory, knownSections }) {
  const { substantive, proceduralKeys } = findMatchedStatutoryEntries(description, knownSections);

  const hasSevereOffence = substantive.some((s) => s.maxYears >= 10);
  const allBailable =
    substantive.length > 0 && substantive.every((s) => s.bailable === "Bailable");
  const anyCognizable =
    substantive.length === 0 ? true : substantive.some((s) => s.cognizable === "Cognizable");

  const bailableStatus = allBailable ? "Bailable" : "Non-Bailable";
  const cognizableStatus = anyCognizable ? "Cognizable" : "Non-Cognizable";

  // Determine recommended bail type and competent forum
  let recommendedBailType = "Regular Bail u/s 480/483 BNSS";
  let competentForum = "Judicial Magistrate First Class (JMFC) / Sessions Court";
  let primaryProceduralKey = "BNSS_480";

  if (bailableStatus === "Bailable") {
    if (custodyStatus === "Not Arrested (Apprehending Arrest)") {
      recommendedBailType = "Police Bail u/s 478 BNSS";
      competentForum = "Police Officer-in-Charge (or Judicial Magistrate on appearance)";
    } else {
      recommendedBailType = "Police Bail u/s 478 BNSS";
      competentForum = "Police Officer-in-Charge / Judicial Magistrate First Class";
    }
    primaryProceduralKey = "BNSS_478";
  } else if (custodyStatus === "Not Arrested (Apprehending Arrest)") {
    recommendedBailType = "Anticipatory Bail u/s 482 BNSS";
    competentForum = hasSevereOffence ? "Sessions Court or High Court" : "Court of Session (or High Court)";
    primaryProceduralKey = "BNSS_482";
  } else if (
    /\b(60 days|90 days|chargesheet not filed|default bail|187\(3\)|167\(2\))\b/i.test(
      `${description} ${knownSections}`
    )
  ) {
    recommendedBailType = "Default Bail u/s 187(3) BNSS";
    competentForum = "Jurisdictional Judicial Magistrate (JMFC)";
    primaryProceduralKey = "BNSS_187";
  } else {
    recommendedBailType = "Regular Bail u/s 480/483 BNSS";
    competentForum = hasSevereOffence
      ? "Sessions Court or High Court (u/s 483 BNSS)"
      : "Judicial Magistrate First Class u/s 480 BNSS (or Sessions Court u/s 483 BNSS)";
    primaryProceduralKey = hasSevereOffence ? "BNSS_483" : "BNSS_480";
  }

  // Calculate readiness score (0-100%)
  let readinessScore = 62;
  if (bailableStatus === "Bailable") readinessScore = 92;
  else if (hasSevereOffence) readinessScore = 28;
  else if (substantive.some((s) => s.maxYears <= 7)) readinessScore = 70;

  if (applicantCategory.includes("479")) {
    readinessScore = Math.min(96, readinessScore + 12);
  } else if (applicantCategory.includes("480")) {
    readinessScore = Math.min(95, readinessScore + 14);
  }
  if (custodyStatus === "Not Arrested (Apprehending Arrest)" && !hasSevereOffence) {
    readinessScore = Math.min(94, readinessScore + 6);
  }
  if (recommendedBailType.includes("187(3)")) {
    readinessScore = 90;
  }

  // Build section comparison rows (substantive + applicable procedural BNSS sections)
  const sectionMappings = substantive.map((s) => ({
    oldSection: s.oldSection,
    newSection: s.newSection,
    offenceTitle: s.offenceTitle,
    maxPunishment: s.maxPunishment,
    bailable: s.bailable,
    cognizable: s.cognizable,
  }));

  const procToInclude = new Set([primaryProceduralKey, ...proceduralKeys]);
  if (applicantCategory.includes("479")) procToInclude.add("BNSS_479");
  if (applicantCategory.includes("480")) procToInclude.add("BNSS_480");
  if (bailableStatus === "Non-Bailable" && custodyStatus !== "Not Arrested (Apprehending Arrest)") {
    procToInclude.add("BNSS_483");
  }

  for (const key of procToInclude) {
    const proc = PROCEDURAL_MAPPINGS[key];
    if (proc) {
      sectionMappings.push({
        oldSection: proc.oldSection,
        newSection: proc.newSection,
        offenceTitle: proc.offenceTitle,
        maxPunishment: proc.maxPunishment,
        bailable: "Procedural",
        cognizable: "N/A",
      });
    }
  }

  // Statutory grounds
  const statutoryGrounds = [];
  if (bailableStatus === "Bailable") {
    statutoryGrounds.push(
      "Under Section 478 BNSS (formerly CrPC Sec. 436), bail is a statutory right in bailable offences upon furnishing reasonable surety or personal bond."
    );
  }
  if (substantive.some((s) => s.maxYears <= 7) && !hasSevereOffence) {
    statutoryGrounds.push(
      "For offences punishable up to 7 years (e.g., BNS Sec. 85 or Sec. 318(4)), police must satisfy Section 35(3) BNSS (formerly CrPC Sec. 41A) notice requirements and Arnesh Kumar arrest safeguards before effecting arrest."
    );
  }
  if (recommendedBailType.includes("482")) {
    statutoryGrounds.push(
      "Anticipatory bail under Section 482 BNSS protects liberty where there is reasonable apprehension of arrest and custodial interrogation is unnecessary."
    );
  }
  if (applicantCategory.includes("479")) {
    statutoryGrounds.push(
      "Section 479 BNSS First-Time Offender Relief: A first-time undertrial offender who has undergone detention up to one-third of the maximum prescribed imprisonment is entitled to release on bond."
    );
  }
  if (applicantCategory.includes("480")) {
    statutoryGrounds.push(
      "Section 480(1) BNSS Proviso: Special statutory discretion favours granting bail to a person under 16 years, a woman, or a sick/infirm applicant even in non-bailable matters."
    );
  }
  if (statutoryGrounds.length === 0) {
    statutoryGrounds.push(
      "Bail evaluation under BNSS 2023 weighs the gravity of the accusation, prima facie evidence, flight risk, and absence of witness tampering."
    );
  }

  const bailConditions = [
    "Execute personal bail bond and/or solvent surety bond to the satisfaction of the Court/Officer.",
    "Comply with Section 35 BNSS notice and appear before the Investigating Officer whenever summoned.",
    "Do not directly or indirectly induce, threaten, or tamper with prosecution witnesses or digital/documentary evidence.",
    "Do not leave the territorial jurisdiction of the Court or India without prior Court permission (surrender passport if directed).",
  ];

  const documentChecklist = [
    "Certified/True copy of FIR, Zero FIR, or Private Complaint",
    "Aadhaar Card / Government Photo ID & Local Address Proof of Applicant",
    "Solvent Surety Documents (ID, Address Proof, Affidavit & Property/Salary Proof)",
    custodyStatus === "Not Arrested (Apprehending Arrest)"
      ? "Section 35 BNSS Police Notice / Summons or Written Threat/Complaint Proof"
      : "Arrest Memo, Remand Order / Custody Warrant & Medical Examination Copy",
    "Signed Vakalatnama & Bail Affidavit",
  ];

  if (applicantCategory.includes("480")) {
    documentChecklist.push("Medical Records / Age Proof / Identity Supporting BNSS Sec. 480 Proviso");
  }
  if (applicantCategory.includes("479")) {
    documentChecklist.push("No-Prior-Conviction Affidavit & Custody Period Certificate (BNSS Sec. 479)");
  }

  const summary =
    substantive.length > 0
      ? `Mapped ${substantive.map((s) => `${s.oldSection} → ${s.newSection}`).join(", ")}. Based on ${custodyStatus} and ${applicantCategory}, the primary remedy is ${recommendedBailType} before ${competentForum}.`
      : `Evaluated under BNSS 2023 for ${custodyStatus} (${applicantCategory}). Primary recommended procedural path is ${recommendedBailType} before ${competentForum}.`;

  return {
    bailableStatus,
    cognizableStatus,
    recommendedBailType,
    readinessScore,
    summary,
    sectionMappings,
    competentForum,
    statutoryGrounds,
    bailConditions,
    documentChecklist,
    analysisSource: "deterministic",
  };
}

async function analyzeBailCase(payload) {
  const description = String(payload.description || "").trim();
  const custodyStatus = String(payload.custodyStatus || "Not Arrested (Apprehending Arrest)");
  const applicantCategory = String(payload.applicantCategory || "General");
  const knownSections = String(payload.knownSections || "").trim();

  const baseline = buildDeterministicBailAnalysis({
    description,
    custodyStatus,
    applicantCategory,
    knownSections,
  });

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey || apiKey.includes("your_") || apiKey.trim() === "") {
    return baseline;
  }

  try {
    const systemPrompt =
      "You are an expert Indian Criminal Law & Bail Intelligence Analyzer grounded strictly in Bharatiya Nyaya Sanhita (BNS) 2023 and Bharatiya Nagarik Suraksha Sanhita (BNSS) 2023.\n" +
      "Return ONLY valid JSON matching this exact schema:\n" +
      "{\n" +
      '  "bailableStatus": "Bailable" | "Non-Bailable",\n' +
      '  "cognizableStatus": "Cognizable" | "Non-Cognizable",\n' +
      '  "recommendedBailType": "Police Bail u/s 478 BNSS" | "Regular Bail u/s 480/483 BNSS" | "Anticipatory Bail u/s 482 BNSS" | "Default Bail u/s 187(3) BNSS",\n' +
      '  "readinessScore": number (integer 0 to 100),\n' +
      '  "summary": string (2-3 concise sentences summarizing BNS/BNSS status and immediate legal posture),\n' +
      '  "sectionMappings": [\n' +
      '    { "oldSection": string, "newSection": string, "offenceTitle": string, "maxPunishment": string, "bailable": string, "cognizable": string }\n' +
      "  ],\n" +
      '  "competentForum": string,\n' +
      '  "statutoryGrounds": string[] (3-5 concise BNSS/BNS statutory grounds),\n' +
      '  "bailConditions": string[] (3-4 standard bail conditions),\n' +
      '  "documentChecklist": string[] (4-6 required filing documents)\n' +
      "}\n" +
      "Rules:\n" +
      "- Ground your mapping in the Deterministic Statutory Baseline provided below; do NOT invent non-existent BNS or BNSS section numbers.\n" +
      "- Keep every string concise, accurate, and practical.";

    const userPrompt =
      `Case Facts / FIR Description:\n${description}\n\n` +
      `Custody Status: ${custodyStatus}\n` +
      `Applicant Category: ${applicantCategory}\n` +
      `Known Sections Provided: ${knownSections || "None specified"}\n\n` +
      `Deterministic Statutory Baseline:\n${JSON.stringify(baseline, null, 2)}`;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-120b",
        temperature: 0,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.warn("[BailAnalyzer] Groq API non-OK response, using deterministic fallback:", response.status, errText);
      return baseline;
    }

    const data = await response.json();
    const rawContent = data?.choices?.[0]?.message?.content;
    if (!rawContent) return baseline;

    const parsed = JSON.parse(rawContent);
    const score = Number(parsed.readinessScore);

    return {
      bailableStatus:
        parsed.bailableStatus === "Bailable" || parsed.bailableStatus === "Non-Bailable"
          ? parsed.bailableStatus
          : baseline.bailableStatus,
      cognizableStatus:
        parsed.cognizableStatus === "Cognizable" || parsed.cognizableStatus === "Non-Cognizable"
          ? parsed.cognizableStatus
          : baseline.cognizableStatus,
      recommendedBailType:
        typeof parsed.recommendedBailType === "string" && parsed.recommendedBailType.trim()
          ? parsed.recommendedBailType.trim()
          : baseline.recommendedBailType,
      readinessScore: Number.isFinite(score)
        ? Math.max(0, Math.min(100, Math.round(score)))
        : baseline.readinessScore,
      summary:
        typeof parsed.summary === "string" && parsed.summary.trim()
          ? parsed.summary.trim()
          : baseline.summary,
      sectionMappings:
        Array.isArray(parsed.sectionMappings) && parsed.sectionMappings.length > 0
          ? parsed.sectionMappings
          : baseline.sectionMappings,
      competentForum:
        typeof parsed.competentForum === "string" && parsed.competentForum.trim()
          ? parsed.competentForum.trim()
          : baseline.competentForum,
      statutoryGrounds:
        Array.isArray(parsed.statutoryGrounds) && parsed.statutoryGrounds.length > 0
          ? parsed.statutoryGrounds
          : baseline.statutoryGrounds,
      bailConditions:
        Array.isArray(parsed.bailConditions) && parsed.bailConditions.length > 0
          ? parsed.bailConditions
          : baseline.bailConditions,
      documentChecklist:
        Array.isArray(parsed.documentChecklist) && parsed.documentChecklist.length > 0
          ? parsed.documentChecklist
          : baseline.documentChecklist,
      analysisSource: "ai+statutory",
    };
  } catch (err) {
    console.warn("[BailAnalyzer] Falling back to deterministic statutory engine:", err.message);
    return baseline;
  }
}

module.exports = {
  STATUTORY_MAPPINGS,
  PROCEDURAL_MAPPINGS,
  analyzeBailCase,
  buildDeterministicBailAnalysis,
};
