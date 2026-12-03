/**
 * Perform comprehensive legal document analysis on extracted text
 */
function analyzeLegalDocument(extractedText, userPrompt, fileName) {
  // Strict Validation: If text is missing or less than 30 characters, reject with exact error message
  if (!extractedText || typeof extractedText !== "string" || extractedText.trim().length < 30) {
    return "Couldn't read this document clearly. Please try a clearer scan or type your question instead.";
  }

  const cleanText = extractedText.toLowerCase().trim();
  const prompt = (userPrompt || "").trim();

  // 1. Detect Document Type
  const docType = detectDocumentType(cleanText, fileName);

  // 2. Extract Key Dates and Deadlines
  const datesInfo = extractDatesAndDeadlines(extractedText);

  // 3. Analyze Red Flags & Legal Violations
  const redFlags = analyzeRedFlags(docType, cleanText, datesInfo);

  // 4. Determine Legal Action Steps from Knowledge Base
  const actionSteps = getActionStepsForDocType(docType, cleanText);

  // 5. Generate Response Letter Template
  const responseLetter = generateResponseLetterTemplate(docType, datesInfo);

  // 6. Format Final Structured Output
  return formatStructuredDocumentOutput({
    docType,
    fileName,
    prompt,
    datesInfo,
    redFlags,
    actionSteps,
    responseLetter,
    extractedSnippet: extractedText.substring(0, 300),
  });
}

function detectDocumentType(text, fileName) {
  const fileLower = (fileName || "").toLowerCase();

  // Rent / Eviction Notice
  if (
    text.includes("rent") &&
    (text.includes("increase") || text.includes("hike") || text.includes("notice")) &&
    !text.includes("vacate") &&
    !text.includes("evict")
  ) {
    return "Rent Increase Notice";
  }

  if (
    text.includes("eviction") ||
    text.includes("vacate") ||
    text.includes("quit notice") ||
    text.includes("hand over possession") ||
    fileLower.includes("eviction")
  ) {
    return "Eviction Notice / Notice to Vacate";
  }

  if (
    text.includes("termination") ||
    text.includes("dismissal") ||
    text.includes("redundancy") ||
    text.includes("retrenchment") ||
    text.includes("relieved from duties") ||
    fileLower.includes("termination")
  ) {
    return "Employment Termination Letter";
  }

  if (
    text.includes("tenancy agreement") ||
    text.includes("lease contract") ||
    text.includes("landlord and tenant") ||
    fileLower.includes("lease") ||
    fileLower.includes("tenancy")
  ) {
    return "Lease / Tenancy Agreement";
  }

  if (
    text.includes("demand letter") ||
    text.includes("notice of demand") ||
    text.includes("outstanding balance") ||
    text.includes("fail to pay")
  ) {
    return "Legal Demand Letter";
  }

  if (
    text.includes("summons") ||
    text.includes("plaint") ||
    text.includes("court") ||
    text.includes("magistrate")
  ) {
    return "Court Summons / Legal Notice";
  }

  return "Legal Document / Notice";
}

function extractDatesAndDeadlines(text) {
  const results = [];

  // Regex patterns for days (e.g. 3 days, 7 days, 14 days, 30 days, 28 days, 1 month)
  const daysMatch = text.match(/(\d+|\bthree\b|\bseven\b|\bfourteen\b|\bthirty\b)\s*(days|day|hours|weeks|months)/gi);
  if (daysMatch && daysMatch.length > 0) {
    results.push(`Notice Period Mentioned: "${daysMatch.slice(0, 3).join(", ")}"`);
  }

  // Regex for specific date formats (e.g. 12/05/2024, 15th January 2025, 2024-10-01)
  const dateRegex = /\b(\d{1,2}[\/\.-]\d{1,2}[\/\.-]\d{2,4}|\d{1,2}(?:st|nd|rd|th)?\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{2,4})\b/gi;
  const datesFound = text.match(dateRegex);

  if (datesFound && datesFound.length > 0) {
    const uniqueDates = [...new Set(datesFound)];
    results.push(`Key Dates Identified: ${uniqueDates.slice(0, 4).join(" | ")}`);
  } else {
    results.push("Key Dates Identified: Date of issuance / effective date specified in text.");
  }

  return results.join("\n");
}

function analyzeRedFlags(docType, lowerText, datesInfo) {
  const redFlags = [];

  if (docType.includes("Rent Increase Notice")) {
    if (
      lowerText.includes("3 days") ||
      lowerText.includes("7 days") ||
      lowerText.includes("immediate") ||
      lowerText.includes("14 days")
    ) {
      redFlags.push(
        "⚠️ VIOLATION: Rent increase notice period is shorter than the legally required written notice period."
      );
    }
  } else if (docType.includes("Eviction Notice")) {
    if (
      lowerText.includes("3 days") ||
      lowerText.includes("7 days") ||
      lowerText.includes("24 hours") ||
      lowerText.includes("48 hours") ||
      lowerText.includes("14 days") ||
      lowerText.includes("immediate")
    ) {
      redFlags.push(
        "⚠️ CRITICAL VIOLATION: The notice period provided is shorter than the statutory 30 to 90 days required by the Landlord and Tenant Act."
      );
    }
    if (
      lowerText.includes("lock") ||
      lowerText.includes("seize") ||
      lowerText.includes("belongings") ||
      lowerText.includes("water")
    ) {
      redFlags.push(
        "⚠️ ILLEGAL THREAT: Threatening lockout, utility disconnection, or seizure of goods without a court warrant is strictly unlawful."
      );
    }
    if (!lowerText.includes("court") && !lowerText.includes("tribunal")) {
      redFlags.push(
        "⚠️ PROCEDURAL DEFECT: Notice issued without prior Rent Tribunal or Court authorization."
      );
    }
  } else if (docType.includes("Employment Termination")) {
    if (
      lowerText.includes("immediate") ||
      lowerText.includes("24 hours") ||
      lowerText.includes("3 days") ||
      lowerText.includes("7 days")
    ) {
      redFlags.push(
        "⚠️ VIOLATION: Termination notice is shorter than the statutory 28-day notice (or 1 month salary in lieu) under Employment Law."
      );
    }
    if (!lowerText.includes("hearing") && !lowerText.includes("explanation")) {
      redFlags.push(
        "⚠️ UNFAIR DISMISSAL: No prior disciplinary hearing or written explanation opportunity was documented."
      );
    }
  } else {
    redFlags.push(
      "⚠️ NOTICE: Review all contractual terms carefully before signing or complying with unilateral demands."
    );
  }

  if (redFlags.length === 0) {
    redFlags.push(
      "✔️ No immediate statutory violations detected, but verification with a legal advocate is recommended."
    );
  }

  return redFlags.join("\n");
}

function getActionStepsForDocType(docType, lowerText) {
  if (docType.includes("Rent Increase")) {
    return `1. Do not agree to the arbitrary increase verbally.
2. Send a formal written objection pointing out insufficient notice.
3. Continue paying the current agreed rent amount while negotiations or tribunal dispute is pending.`;
  }

  if (docType.includes("Eviction Notice")) {
    return `1. Do not abandon the premises or pay illegal extortion fees.
2. Issue a formal written objection to the landlord pointing out the illegal notice period.
3. Keep copies of this notice, rent receipts, and communications.
4. Report any lockout threats to the local police station to obtain an Occurrence Book (OB) entry.
5. Apply for an emergency protection injunction at the Rent Restriction Tribunal.`;
  }

  if (docType.includes("Employment Termination")) {
    return `1. Request a formal letter detailing the specific legal reasons for termination.
2. Gather employment contract, payslips, and performance records.
3. Calculate entitled terminal dues (salary in lieu of notice, unused leave payout, severance).
4. Lodge a formal complaint with the County Labor Officer if terminal dues are withheld.`;
  }

  return `1. Keep physical and digital copies of this document securely.
2. Review all highlighted dates and red flags above.
3. Send a formal written response or seek legal advice from a certified legal advocate.`;
}

function generateResponseLetterTemplate(docType, datesInfo) {
  if (docType.includes("Eviction Notice") || docType.includes("Rent Increase")) {
    return `[Your Name]
[Your Address / House Number]
[Date]

To: [Landlord / Managing Agent Name]
[Landlord Address]

RE: FORMAL OBJECTION TO UNLAWFUL NOTICE

I am writing in response to the notice dated [Notice Date] received regarding premises [House/Apartment Number].

Please be advised that under the Landlord and Tenant Act, tenants are entitled to proper statutory written notice (30 to 90 days). The short notice provided fails to comply with statutory legal requirements and is therefore legally invalid.

I request that you withdraw this unlawful notice immediately. Be advised that any attempt to lock out, disconnect utilities, or seize personal property will be reported to the police (OB) and escalated to the Rent Restriction Tribunal for injunctive relief and damages.

Sincerely,
[Your Name]
[Your Contact Phone Number]`;
  }

  if (docType.includes("Employment Termination")) {
    return `[Your Name]
[Your Position / Employee ID]
[Date]

To: Human Resources / Management
[Company Name]

RE: DEMAND FOR STATUTORY TERMINAL DUES AND NOTICE PAY

I am writing regarding the termination letter issued to me on [Date]. 

Please be advised that under the Employment Act, I am legally entitled to statutory notice pay (or 28 days' written notice), payout for accrued unused annual leave, and a Certificate of Service.

Kindly confirm in writing within seven (7) days when my full terminal dues will be processed and disbursed to my bank account.

Sincerely,
[Your Name]`;
  }

  return `[Your Name]
[Your Address]
[Date]

To: [Recipient Name / Organization]

RE: FORMAL RESPONSE & ACKNOWLEDGMENT OF NOTICE

I acknowledge receipt of your notice dated [Date]. Please be informed that I am currently reviewing the contents with my legal representative and will provide a full formal response within seven (7) business days.

Sincerely,
[Your Name]`;
}

function formatStructuredDocumentOutput(data) {
  return `📄 **Document Type Detected:**
${data.docType} (File: ${data.fileName})

📅 **Key Dates & Deadlines Found:**
${data.datesInfo}

🚩 **Red Flags & Legal Violations:**
${data.redFlags}

💡 **Recommended Action Steps:**
${data.actionSteps}

📝 **Generated Response Letter Template:**
\`\`\`text
${data.responseLetter}
\`\`\`

🔒 **Privacy Note:**
Your document was processed securely to generate this analysis and is not stored or shared.`;
}

module.exports = {
  analyzeLegalDocument,
};
