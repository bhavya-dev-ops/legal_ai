const fs = require("fs");
const path = require("path");

// Comprehensive Legal Knowledge Base
const legalKnowledgeBase = [
  {
    intent: "unpaid_salary",
    keywords: [
      "salary",
      "unpaid",
      "wages",
      "paycheck",
      "overdue salary",
      "boss wont pay",
      "delayed pay",
      "refuses to pay",
      "pay me",
      "pending salary",
      "employer not paying",
    ],
    answer: (query) => `If your employer refuses to pay your overdue salary, here are the legal steps you should take:

1. Issue a Formal Written Demand Notice:
Send a formal letter or email to your HR department or employer requesting full payment of your outstanding salary within 7 to 14 days.

2. Document All Evidence:
Gather your employment contract, bank statements, payslips, work logs, and any email/WhatsApp communications regarding your unpaid wages.

3. Report to the Labor Office:
If the employer does not pay after the demand notice, file a formal complaint with your local County Labor Officer for mediation.

4. File a Claim in Court:
If mediation fails, you can file a lawsuit at the Employment and Labor Relations Court to recover your unpaid salary along with statutory interest and damages for breach of contract.

Under labor laws, employers are legally required to pay agreed remuneration on or before the due date. Unlawful wage withholding is strictly prohibited.`
  },
  {
    intent: "job_termination",
    keywords: [
      "fire",
      "fired",
      "termination",
      "dismissal",
      "notice period",
      "sack",
      "layoff",
      "retrench",
      "resignation",
      "wrongful dismissal",
    ],
    answer: (query) => `Here is the legal procedure regarding job termination and notice periods:

1. Statutory Notice Period:
For monthly contracts, employers must give at least 28 days (or 1 month) written notice, or pay 1 month's salary in lieu of notice.

2. Valid Reason Required:
Employers cannot terminate an employee arbitrarily. Termination must be based on valid reasons such as misconduct, poor performance, or redundancy after proper administrative process.

3. Right to a Hearing:
Before dismissal for misconduct, the employee has the legal right to receive a written explanation and defend themselves in a disciplinary hearing accompanied by a colleague or union representative.

4. Final Dues & Severance:
Upon termination, you are entitled to your final month's salary, accrued annual leave payout, severance pay (if retrenched), and a Certificate of Service.`
  },
  {
    intent: "rent_increase",
    keywords: [
      "rent",
      "increase",
      "rent hike",
      "raising rent",
      "landlord increase",
      "rent notice",
      "higher rent",
    ],
    answer: (query) => `Regarding landlord rent increases:

1. Mandatory Notice Period:
A landlord cannot increase your rent without giving formal written notice (typically 30 to 90 days in advance as specified in your lease agreement).

2. Fixed-Term Leases:
If you signed a fixed-term lease (e.g. 1 year), rent cannot be increased during that term unless explicitly stipulated in the agreement.

3. Unreasonable Rent Increases:
If the proposed increase is unreasonable or arbitrary, you have the right to negotiate or submit a dispute to the local Rent Restriction Tribunal.

4. Legal Remedy:
Do not stop paying your normal rent. Continue paying the current agreed rent rate while your formal objection or tribunal dispute is pending.`
  },
  {
    intent: "illegal_eviction",
    keywords: [
      "evict",
      "eviction",
      "lock out",
      "lockout",
      "kick out",
      "throw out",
      "belongings",
      "seize property",
      "locked out",
    ],
    answer: (query) => `If your landlord is threatening or carrying out an illegal eviction:

1. Court Order Mandatory:
It is illegal for a landlord to lock you out, disconnect water/electricity, or throw out your belongings without a valid Eviction Order from a court or Rent Tribunal.

2. Seizure of Belongings:
Landlords cannot seize or sell your personal property for unpaid rent without an official Distress for Rent court warrant.

3. Immediate Actions to Take:
• Report the lockout immediately to the nearest police station to obtain an Occurrence Book (OB) entry.
• Take photos and videos of locked doors, changed locks, or disconnected utilities.
• Apply for an emergency injunction at the Rent Restriction Tribunal or Magistrate's Court to restore access to your house.`
  },
  {
    intent: "land_dispute",
    keywords: [
      "land",
      "title deed",
      "boundary",
      "encroaching",
      "land plot",
      "beacons",
      "surveyor",
      "property dispute",
    ],
    answer: (query) => `Regarding land and boundary disputes:

1. Verify Land Title:
Conduct an official search at the Ministry of Lands registry to confirm the legitimate registered owner and title details.

2. Boundary Verification:
If a neighbor is encroaching on your land, hire a registered surveyor and request a boundary re-establishment from the Land Registrar based on official Registry Index Maps (RIM).

3. Court Proceedings:
Do not demolish encroaching structures by force. If negotiations fail, submit a dispute to the Environment and Land Court (ELC) for an order of injunction and removal.`
  },
  {
    intent: "family_custody_maintenance",
    keywords: [
      "custody",
      "child support",
      "maintenance",
      "divorce",
      "marriage",
      "separation",
      "matrimonial",
      "child",
    ],
    answer: (query) => `Regarding child custody, child maintenance, and family disputes:

1. Best Interests of the Child:
Child custody and support decisions under family law strictly prioritize the health, safety, and education of the child.

2. Equal Parental Responsibility:
Both parents share equal financial and moral responsibility to provide for food, shelter, medical care, and school fees regardless of marital status.

3. Matrimonial Property:
During separation or divorce, property acquired during marriage is divided based on financial and non-financial (homecare, child-rearing) contributions.

4. How to Apply:
You can file a maintenance application at the Children's Court or request free mediation through the local Children's Department.`
  },
  {
    intent: "police_arrest_rights",
    keywords: [
      "arrest",
      "police",
      "bail",
      "bond",
      "police station",
      "ob number",
      "handcuffed",
      "rights on arrest",
      "arrested",
    ],
    answer: (query) => `Your fundamental constitutional rights upon arrest:

1. Right to Information:
Police officers must inform you immediately of the exact reason for your arrest.

2. Right to Silence:
You have the right to remain silent and consult a legal advocate before giving any official statement.

3. 24-Hour Rule:
An arrested person must be brought before a court of law within 24 hours (or the next working day).

4. Right to Bail/Bond:
You are entitled to reasonable cash bail or police bond pending trial unless there are compelling legal reasons denied by court.`
  },
  {
    intent: "consumer_refund",
    keywords: [
      "fraud",
      "scam",
      "refund",
      "defective",
      "warranty",
      "consumer",
      "fake product",
      "merchant",
    ],
    answer: (query) => `Regarding consumer protection and refunds for defective goods:

1. Implied Warranty Rights:
Goods purchased must meet quality standards, be fit for purpose, and match advertised specifications.

2. Right to Refund or Replacement:
If a product is defective or fraudulent, you are entitled to a full refund, repair, or replacement.

3. Action Steps:
Keep receipts and proof of transaction. Write a formal complaint letter to the merchant. If unfulfilled, lodge a complaint with the Competition Authority or Consumer Protection Board.`
  },
  {
    intent: "self_defence_rights",
    category: "Self-Defence & Personal Safety",
    keywords: [
      "self defence",
      "self defense",
      "attack",
      "assault",
      "protect myself",
      "hit back",
      "private defence",
      "fight back",
      "defend myself"
    ],
    title: "Right to Private Defence — Legal Limits & Protections",
    summary: "Law permits reasonable force to protect yourself, others, or property from unlawful attack, but the force used must be proportionate.",
    applicable_laws: "Bharatiya Nyaya Sanhita 2023 (Sections 34-44) — formerly Indian Penal Code 1860 (Sections 96-106)",
    details: "1. **When It Applies**: You can use reasonable force to defend your own body, another person's body, or property against an ongoing unlawful attack — not after the threat has ended.\n2. **Proportionality Rule**: The force used must match the threat. Using excessive/deadly force against a minor threat can turn you from victim to accused.\n3. **No Right to Retaliate**: Private defence only applies during the attack — retaliating after the danger has passed is not covered and may be treated as a separate offence.\n4. **Right Extends to Property**: You may also use reasonable force to prevent theft, robbery, mischief, or criminal trespass on your property.\n5. **Duty to Report**: Even in a valid self-defence situation, report the incident to police immediately and get an OB/FIR entry — do not assume the law will automatically side with you without evidence.",
    action_steps: [
      "Stop applying force the moment the threat ends.",
      "Report the incident to the nearest police station immediately and get it documented.",
      "Preserve any evidence (injuries, witnesses, CCTV) supporting that you acted in self-defence.",
      "Consult a criminal lawyer before giving any detailed statement if the other party is injured or files a complaint."
    ],
    answer: (query) => `🛡️ **Right to Private Defence — Legal Limits & Protections**:

Applicable Laws: Bharatiya Nyaya Sanhita 2023 (Sections 34-44) — formerly Indian Penal Code 1860 (Sections 96-106)

1. When It Applies:
You can use reasonable force to defend your own body, another person's body, or property against an ongoing unlawful attack — not after the threat has ended.

2. Proportionality Rule (CRITICAL MANDATORY CAVEAT):
⚠️ The force used must match the threat. Using excessive/deadly force against a minor threat can turn you from victim to accused.

3. No Right to Retaliate:
Private defence only applies during the attack — retaliating after the danger has passed is not covered and may be treated as a separate offence.

4. Right Extends to Property:
You may also use reasonable force to prevent theft, robbery, mischief, or criminal trespass on your property.

5. Duty to Report & Action Steps:
• Stop applying force the moment the threat ends.
• Report the incident to the nearest police station immediately and get an official FIR/OB entry — do not assume the law will automatically side with you without evidence.
• Preserve any evidence (injuries, witnesses, CCTV) supporting that you acted in self-defence.
• Consult a criminal lawyer before giving any detailed statement if the other party is injured or files a complaint.`
  },
  {
    intent: "road_accidents",
    category: "Traffic & Road Accidents",
    keywords: [
      "bike",
      "car",
      "hit",
      "accident",
      "crash",
      "collision",
      "vehicle",
      "road",
      "traffic",
      "hit a car",
      "hit by car",
      "motorcycle",
      "scooter",
      "driver",
      "insurance",
      "fir",
      "ob number",
      "damaged",
      "over-speeding",
      "hitting a car",
      "bike accident"
    ],
    title: "Procedure Following a Road Traffic Incident / Bike-Car Collision",
    answer: (query) => `🚗 **Legal Procedure & Action Steps Following a Bike/Car Collision**:

1. Ensure Safety & Seek Medical Help:
Immediately check for injuries to yourself, passengers, or the other party. If anyone is injured, call emergency services (108 / 911 / 112) or seek medical assistance right away.

2. Do Not Flee the Scene (Hit-and-Run Warning):
⚠️ Leaving the scene of an accident without exchanging information or reporting to police is a serious offence (Hit and Run). Stay at the location if it is safe to do so.

3. Document Evidence & Photos:
Take clear photos and videos of the damage to both your bike and the car, the position of vehicles, brake marks, road signals, and surrounding area. Note down the vehicle registration numbers and contact details of any witnesses.

4. Exchange Contact & Insurance Info:
Exchange names, phone numbers, and motor insurance details with the car driver. Remain calm and refrain from making binding verbal admissions of fault at the scene.

5. Report to Police Station (FIR / OB Entry):
Report the incident to the nearest police station or traffic police officer as soon as possible. Get an official FIR or Occurrence Book (OB) entry — this is essential for motor insurance claims and court protection.

6. Notify Your Insurance Provider:
Inform your motor insurance provider within 24 to 48 hours to initiate third-party property damage or personal injury claims.`
  },
  {
    intent: "harassment_bullying_abuse",
    category: "Harassment, Bullying & Personal Safety",
    keywords: [
      "harass",
      "harassment",
      "harash",
      "harsh",
      "someone harsh with me",
      "someone harash with me",
      "someone harassing me",
      "harassed",
      "harassing",
      "bully",
      "bullied",
      "bullying",
      "ragging",
      "hostel ragging",
      "stalking",
      "stalker",
      "abuse",
      "abusing",
      "mental harassment",
      "workplace harassment",
      "intimidate",
      "threat",
      "threatened",
      "threatening",
      "teasing",
      "eve teasing"
    ],
    title: "Legal Guidance on Harassment, Bullying, Ragging & Intimidation",
    answer: (query) => `🛑 **Legal Guidance & Action Steps for Harassment / Bullying / Ragging**:

Harassment, threats, and bullying (whether in public, at work, in hostels/schools, or online) are serious unlawful offenses under statutory and criminal law. Here are your legal rights and immediate action steps:

1. **Document All Evidence**:
Save all messages, emails, call records, screenshots, or videos. Note down dates, times, locations, and names or descriptions of the harasser(s) and any witnesses.

2. **File an Official Police Complaint (FIR / OB Entry)**:
Visit the nearest police station immediately to file a complaint (FIR / Occurrence Book entry) for criminal intimidation, harassment, or stalking.

3. **Institutional Reporting (Hostel / Campus / Workplace)**:
• **In Educational Institutions/Hostels (Anti-Ragging Rights)**: Ragging and student harassment are strictly illegal. Report the incident to your institution's Anti-Ragging Committee or Principal.
• **In Workplaces (POSH / Labor Law)**: Report sexual or verbal harassment to the Internal Complaints Committee (ICC) or HR department.

4. **Seek Protection & Restraining Orders**:
Under the law, you can seek court protection or a restraining order against persistent stalkers or violent harassers.

5. **Helpline & Emergency Contacts**:
• **National Emergency Helpline**: Call **112** (or 108 / 100) immediately if you are in physical danger.
• **Women's / Student Helpline**: Call **1091** (or local emergency legal aid helpline).

Do not stay silent — the law protects you against any form of physical, mental, or online harassment.`
  },
  {
    intent: "security_deposit",
    category: "Tenancy & Housing",
    keywords: [
      "security deposit",
      "deposit",
      "landlord deposit",
      "return deposit",
      "refund deposit",
      "withholding deposit",
      "advance rent",
    ],
    title: "Tenant Security Deposit Refund & Deduction Rules",
    answer: () => `If your landlord refuses to return your security deposit after moving out:

1. **Inspection & Itemized Deductions**:
Landlords may only deduct for unpaid rent or verified property damage beyond normal wear and tear—never ordinary usage. They must provide an itemized breakdown with repair receipts.

2. **Move-Out Evidence**:
Take dated photos/videos of the empty, clean property during handover and keep rent receipts, utility clearance bills, and written key-return confirmation.

3. **Send a Formal Demand Notice**:
Send a written demand (email/registered letter) giving the landlord 7 to 14 days to refund the deposit balance.

4. **Legal Remedy**:
If unpaid after the deadline, file a claim in the Small Claims Court or Rent Restriction Tribunal to recover the deposit.`
  },
  {
    intent: "domestic_violence",
    category: "Family & Personal Safety",
    keywords: [
      "domestic violence",
      "domestic abuse",
      "husband beating",
      "wife abuse",
      "spouse abuse",
      "dowry",
      "protection order",
      "restraining order",
      "family violence",
    ],
    title: "Domestic Violence Protection & Emergency Legal Remedies",
    answer: () => `If you or someone you know is facing domestic violence or abuse:

1. **Immediate Safety First**:
If you are in danger, call emergency services (**112** / **100**) or women's helpline (**1091**) immediately and move to a safe location.

2. **Medical & Police Documentation**:
Seek medical attention and ask for a Medico-Legal Report (MLR) / injury record. File a police complaint (FIR / OB entry) at the nearest station or Women's Desk.

3. **Protection & Residence Orders**:
You can apply at a Magistrate's Court for an immediate **Protection Order** (barring the abuser from contacting or approaching you), a **Residence Order** (preventing forced eviction from the shared home), and temporary financial maintenance.

4. **Free Support Services**:
Contact your local Protection Officer, Legal Services Authority, or Family Court helpline for free legal representation.`
  },
  {
    intent: "cybercrime_online_fraud",
    category: "Cybercrime & Digital Safety",
    keywords: [
      "cybercrime",
      "cyber crime",
      "hacked",
      "phishing",
      "upi fraud",
      "online scam",
      "online fraud",
      "blackmail",
      "sextortion",
      "otp fraud",
      "identity theft",
      "morphed photo",
    ],
    title: "Cybercrime, Online Financial Fraud & Digital Blackmail",
    answer: () => `Important steps if you experience online fraud, hacking, or digital blackmail:

1. **Freeze Unauthorized Financial Transfers Immediately**:
For bank/UPI/card scams, call your bank's fraud desk and national cyber helpline (e.g., **1930** in India) immediately—early reporting helps freeze stolen funds before withdrawal.

2. **Preserve Digital Evidence**:
Do not delete chats or block before capturing screenshots, transaction IDs, URLs, phone numbers, email headers, and account handles.

3. **File a Cybercrime Complaint & FIR**:
Report the incident at the nearest Cyber Crime Police Station or official cybercrime portal and save the acknowledgment/FIR number.

4. **Blackmail / Non-Consensual Images**:
Do not pay extortion demands. Report blackmail or leaked/morphed media to police and request platform takedown immediately.`
  },
  {
    intent: "theft_robbery_fir",
    category: "Criminal Law & Property",
    keywords: [
      "theft",
      "robbery",
      "stolen",
      "burglary",
      "snatching",
      "pickpocket",
      "lost phone",
      "stolen bike",
      "stolen car",
      "file fir",
    ],
    title: "Theft, Robbery & Filing a Police Report (FIR / OB)",
    answer: () => `Steps to take immediately after theft, robbery, or stolen property:

1. **Report to Police Immediately**:
Visit the nearest police station to file an **FIR** (for cognizable offences like theft/robbery) or get an **Occurrence Book (OB) / Lost Report** entry. Keep a stamped copy of the report.

2. **Block Stolen Devices & Cards**:
If a phone, SIM, or bank card was stolen, block SIM/bank cards immediately and submit an IMEI block request using your police report.

3. **Preserve Evidence**:
Note the exact time, location, serial/chassis/IMEI numbers, and nearby CCTV cameras so police can request footage before it overwrites.

4. **Insurance Claim**:
Submit the police FIR/OB copy to your insurer within the policy reporting window (usually 24–48 hours for vehicles).`
  },
  {
    intent: "debt_loan_cheque",
    category: "Banking, Debt & Financial Disputes",
    keywords: [
      "loan",
      "debt",
      "recovery agent",
      "cheque bounce",
      "bounced check",
      "dishonoured cheque",
      "emi",
      "bank harassment",
      "lender",
    ],
    title: "Loan Recovery Harassment & Cheque Dishonour Rules",
    answer: () => `Key legal rules for loan disputes, recovery agents, and bounced cheques:

1. **Protection Against Recovery Agent Harassment**:
Banks and lenders cannot use threats, physical force, public shaming, or late-night calls to recover loans. Document abusive calls/messages and complain to the lender's grievance officer, Banking Ombudsman, or police.

2. **Cheque Bounce / Dishonour**:
If a cheque bounces due to insufficient funds, the payee must send a formal written demand notice within the statutory period (typically 30 days of bank return memo) giving the drawer time (e.g., 15 days) to pay before filing a court complaint.

3. **Loan Restructuring**:
If facing genuine hardship, write to your lender requesting EMI restructuring or settlement in writing rather than ignoring notices.`
  },
  {
    intent: "contract_breach",
    category: "Civil & Contract Law",
    keywords: [
      "contract",
      "breach of contract",
      "agreement",
      "mou",
      "vendor failed",
      "freelance payment",
      "client not paying",
    ],
    title: "Breach of Contract & Unpaid Invoice Remedies",
    answer: () => `Legal remedies when another party breaches a written or digital agreement:

1. **Review Key Clauses**:
Check payment terms, deliverables, termination clauses, notice period, and dispute resolution (mediation/arbitration/court jurisdiction) in the signed contract or email/WhatsApp agreement.

2. **Serve a Formal Breach / Cure Notice**:
Send a written notice specifying the exact breach, supporting invoices/proof of work, and a clear deadline (typically 7 to 14 days) to cure the breach or pay.

3. **Recover Losses**:
If unresolved, pursue mediation, Small Claims Court (for eligible amounts), or a civil suit for recovery of dues and provable damages.`
  },
  {
    intent: "free_legal_aid",
    category: "Legal Aid & Access to Justice",
    keywords: [
      "free lawyer",
      "legal aid",
      "cannot afford lawyer",
      "pro bono",
      "legal services authority",
      "public defender",
    ],
    title: "Accessing Free Legal Aid & Pro Bono Representation",
    answer: () => `How to get free legal representation if you cannot afford a lawyer:

1. **Legal Services Authority / Legal Aid Office**:
Apply at your District/State Legal Services Authority (DLSA/SLSA) or national Legal Aid board (or use the **Legal Aid Locator** in this app) for free legal advice and representation.

2. **Court-Appointed Counsel**:
If you face criminal charges without legal representation, inform the Magistrate/Judge at your first appearance to request a court-appointed legal aid advocate.

3. **Documents to Carry**:
Bring your ID, case/FIR/notice papers, and basic income/eligibility proof when applying.`
  },
  {
    intent: "sexual_assault_rape",
    category: "Sexual Assault & Personal Safety",
    keywords: [
      "rape",
      "raped",
      "sexual assault",
      "sexual violence",
      "molest",
      "molested",
      "molestation",
      "groped",
      "non consensual",
      "forced sex",
      "zero fir",
    ],
    title: "Sexual Assault & Rape — Immediate Legal & Medical Rights",
    answer: () => `If you or someone you know has experienced sexual assault or rape, your safety comes first. Here are the important immediate and legal steps:

1. **Get to Safety & Call Emergency Help**:
Call **112** (Emergency), **1091** / **181** (Women's Helpline), or **100** (Police) immediately, or reach a trusted person.

2. **Immediate Medical Care & Evidence Preservation**:
• Go to a hospital right away for emergency medical care and a medico-legal examination. Hospitals **cannot** refuse treatment or insist on a police report first.
• If the assault happened recently, try not to wash, shower, or discard clothing so medical/forensic evidence can be preserved.

3. **File a Zero FIR / Police Complaint**:
• You can report the offence at **any** police station (a **Zero FIR** must be registered regardless of where the incident occurred, and police cannot refuse to register it).
• You have the right to have your statement recorded by a **woman police officer** in a safe, private setting, and your identity is legally protected from public disclosure.

4. **Free Legal Aid & Support**:
Request a free advocate and victim compensation assistance through your local District Legal Services Authority (DLSA) or Legal Aid office.`
  }
];

function isSelfHarmOrSuicideQuery(cleanQuery) {
  const normalized = cleanQuery.replace(/[^\w\s]/g, " ").replace(/\s+/g, " ").trim();
  const crisisPatterns = [
    /\bsuicide\b/i,
    /\bsucide\b/i,
    /\bsuiside\b/i,
    /\bsuicidal\b/i,
    /\bsucidal\b/i,
    /\bkill my\s?self\b/i,
    /\bend my life\b/i,
    /\bend it all\b/i,
    /\bwant to die\b/i,
    /\bwanna die\b/i,
    /\bgoing to die\b/i,
    /\bself\s?harm\b/i,
    /\bhurt my\s?self\b/i,
    /\bcut my\s?self\b/i,
    /\bhang my\s?self\b/i,
    /\bno reason to live\b/i,
    /\bmarna chaht[ai]\b/i,
    /\bmar jau\b/i,
    /\baatmahatya\b/i,
  ];
  return crisisPatterns.some((re) => re.test(normalized));
}

function detectHistoryCrisisContext(history = []) {
  if (!Array.isArray(history) || history.length === 0) return null;
  const recentText = history
    .slice(-8)
    .map((m) => (m.message || "").toLowerCase())
    .join(" ");

  if (/\b(rape|raped|sexual assault|molest|zero fir)\b/.test(recentText)) {
    return "sexual_assault";
  }
  if (/\b(domestic violence|husband beating|wife abuse|protection order|dowry)\b/.test(recentText)) {
    return "domestic_violence";
  }
  if (/\b(harass|blackmail|sextortion|stalking|ragging|threat)\b/.test(recentText)) {
    return "harassment";
  }
  if (/\b(loan|debt|recovery agent|cheque bounce)\b/.test(recentText)) {
    return "debt";
  }
  return "general";
}

function getSelfHarmCrisisResponse(history = []) {
  const contextType = detectHistoryCrisisContext(history);

  let contextNote = "";
  if (contextType === "sexual_assault") {
    contextNote =
      "\n\n**You Are Not Alone — Confidential Legal & Support Options for What You Shared:**\n" +
      "• What happened to you is **not your fault**. Please do not carry this trauma alone.\n" +
      "• You can reach **181** / **1091** (24/7 Women's Helpline) for confidential crisis counseling, safe shelter, and help filing a protected Zero FIR with a female officer.\n" +
      "• Free legal aid advocates are available through your local Legal Services Authority so you do not have to fight this alone.";
  } else if (contextType === "domestic_violence" || contextType === "harassment") {
    contextNote =
      "\n\n**Support for Your Situation:**\n" +
      "• What you are facing is unlawful, and you do not have to face it alone.\n" +
      "• You can call **181** / **1091** for immediate protection, shelter support, and free legal aid.";
  } else if (contextType === "debt") {
    contextNote =
      "\n\n**Regarding Financial Stress:**\n" +
      "• Debt or lender harassment is a civil/regulatory issue—it can be handled legally, and recovery threats are unlawful.";
  }

  return `I am very sorry you are going through so much pain right now. **Ending your life is not the right choice—please stay safe and reach out to someone who can support you right now.**

1. **Talk to a Trained Crisis Counselor Immediately (Free & Confidential):**
• **India:** Call **14416** or **1-800-891-4416** (Tele-MANAS 24/7 National Mental Health Helpline) or **9152987821** (iCall).
• **Emergency Danger:** Call **112** (India/EU) or **911** (US/Canada) or go to the nearest hospital emergency room.
• **US & Canada:** Call or text **988** (Suicide & Crisis Lifeline).
• **Outside these regions:** Visit **https://findahelpline.com** for free, confidential 24/7 support in your country.

2. **Stay With Someone You Trust:**
Please reach out to a trusted family member, friend, doctor, or neighbor right now and tell them you need someone with you.${contextNote}

Your life matters, and real help is available right this moment.`;
}

// Helper to check if string is a standalone greeting (does not swallow real legal queries)
function isGreeting(cleanQuery) {
  const greetings = [
    "hello",
    "hi",
    "hey",
    "greetings",
    "good morning",
    "good afternoon",
    "good evening",
    "start",
    "help",
    "who are you",
    "what can you do",
    "menu",
  ];
  const normalized = cleanQuery.replace(/[^\w\s]/g, "").trim();
  if (greetings.includes(normalized)) return true;
  const wordCount = normalized.split(/\s+/).filter(Boolean).length;
  return wordCount <= 2 && greetings.some((g) => normalized === g || normalized.startsWith(g + " "));
}

// Helper to check if text is random gibberish or invalid
function isGibberish(query) {
  const clean = query.trim();
  if (clean.length < 2) return true;
  const lettersOnly = clean.replace(/[^a-zA-Z]/g, "");
  if (lettersOnly.length < 2) return true;
  const vowelCount = (lettersOnly.match(/[aeiouyAEIOUY]/g) || []).length;
  if (vowelCount === 0 && !/^(bns|ipc|crpc|fir|ob|rti|posh)$/i.test(lettersOnly)) {
    return true;
  }
  return false;
}

/**
 * Handle Multi-Turn Conversation History Context & Follow-up Queries
 */
function handleFollowUpQuery(cleanQuery, history = []) {
  // If the query is a detailed scenario (contains if, after, when, or is long), it is a stand-alone question, not a follow-up.
  if (
    cleanQuery.length > 25 ||
    cleanQuery.includes(" if ") ||
    cleanQuery.includes(" after ") ||
    cleanQuery.includes(" when ") ||
    cleanQuery.includes(" about ")
  ) {
    return null;
  }

  const isFollowUp =
    cleanQuery === "ab kya karu" ||
    cleanQuery === "what should i do" ||
    cleanQuery === "what should i do now" ||
    cleanQuery === "what to do now" ||
    cleanQuery === "what next" ||
    cleanQuery === "iske baad" ||
    cleanQuery === "what happens next" ||
    cleanQuery.includes("letter bana do") ||
    cleanQuery.includes("generate letter") ||
    cleanQuery.includes("give me a letter") ||
    cleanQuery.includes("write letter") ||
    cleanQuery.includes("is this legal") ||
    cleanQuery.includes("is this valid");

  if (!isFollowUp || !history || history.length === 0) {
    return null;
  }

  // If the query introduces a specific new legal topic from our knowledge base (e.g., bike, car, accident, salary, etc.),
  // do NOT intercept it as a generic follow-up.
  const hasSpecificNewTopic = legalKnowledgeBase.some((item) =>
    item.keywords.some((kw) => cleanQuery.includes(kw.toLowerCase()))
  );

  if (hasSpecificNewTopic) {
    return null;
  }

  // Scan recent conversation history backwards to extract context
  let recentTopic = "";
  let isDocUpload = false;

  for (let i = history.length - 1; i >= 0; i--) {
    const msgText = (history[i].message || "").toLowerCase();
    if (msgText.includes("uploaded document") || msgText.includes("document type detected")) {
      isDocUpload = true;
      if (msgText.includes("eviction")) recentTopic = "eviction";
      else if (msgText.includes("termination") || msgText.includes("dismissal")) recentTopic = "termination";
      else if (msgText.includes("rent")) recentTopic = "rent_increase";
      else if (msgText.includes("salary") || msgText.includes("unpaid")) recentTopic = "unpaid_salary";
      break;
    }
    if (msgText.includes("rent") || msgText.includes("landlord")) { recentTopic = "rent_increase"; break; }
    if (msgText.includes("salary") || msgText.includes("unpaid") || msgText.includes("boss")) { recentTopic = "unpaid_salary"; break; }
    if (msgText.includes("fire") || msgText.includes("termination")) { recentTopic = "job_termination"; break; }
    if (msgText.includes("arrest") || msgText.includes("police")) { recentTopic = "police_arrest_rights"; break; }
    if (msgText.includes("land") || msgText.includes("boundary")) { recentTopic = "land_dispute"; break; }
    if (msgText.includes("self defence") || msgText.includes("self defense") || msgText.includes("attack") || msgText.includes("hit back")) { recentTopic = "self_defence"; break; }
  }

  // Handle "letter bana do" / "generate letter"
  if (
    cleanQuery.includes("letter bana do") ||
    cleanQuery.includes("generate letter") ||
    cleanQuery.includes("give me a letter") ||
    cleanQuery.includes("write letter")
  ) {
    if (recentTopic === "eviction" || recentTopic === "rent_increase") {
      return `📝 **Formal Objection Letter Template (Rent / Eviction Notice)**:

\`\`\`text
[Your Name]
[Your Address / House Number]
[Date]

To: [Landlord / Managing Agent Name]
[Landlord Address]

RE: FORMAL OBJECTION TO UNLAWFUL NOTICE

I am writing in response to the notice received regarding premises [House/Apartment Number].

Please be advised that under the Landlord and Tenant Act, tenants are entitled to statutory written notice (30 to 90 days). The short notice provided fails to comply with statutory legal requirements and is therefore legally invalid.

I request that you withdraw this notice immediately. Any attempt to lock out, disconnect utilities, or seize personal property will be reported to the police (OB) and escalated to the Rent Restriction Tribunal.

Sincerely,
[Your Name]
[Your Contact Phone Number]
\`\`\``;
    } else if (recentTopic === "termination" || recentTopic === "unpaid_salary") {
      return `📝 **Demand Letter Template (Unpaid Dues / Termination Pay)**:

\`\`\`text
[Your Name]
[Your Position / Employee ID]
[Date]

To: Human Resources / Management
[Company Name]

RE: DEMAND FOR STATUTORY TERMINAL DUES AND UNPAID WAGES

I am writing regarding my employment status and outstanding remuneration. 

Under the Employment Act, I am legally entitled to full payment of all accrued wages, notice pay (or 28 days' written notice), and payout for accrued unused leave.

Kindly confirm in writing within seven (7) days when my full terminal dues will be processed and disbursed to my bank account.

Sincerely,
[Your Name]
\`\`\``;
    } else if (recentTopic === "self_defence") {
      return `📝 **Police Statement / FIR Template (Self-Defence Incident Report)**:

\`\`\`text
[Your Full Name]
[Your Address / Phone Number]
[Date]

To: The Station House Officer (SHO) / Police Station
[Local Police Station Name]

RE: FORMAL INCIDENT REPORT & STATEMENT ON PRIVATE DEFENCE

I am submitting this written statement regarding an incident that occurred on [Date] at approximately [Time] at [Location].

STATEMENT OF FACTS:
I was subjected to an unprovoked unlawful physical attack/threat by [Attacker Name / Description]. To protect my life and body from bodily harm, I exercised my statutory right to private defence using reasonable and necessary force to stop the ongoing attack.

RELEVANT LEGAL PROVISIONS:
Under Bharatiya Nyaya Sanhita 2023 (Sections 34-44) / IPC 1860 (Sections 96-106), every citizen possesses the legal right to private defence against unlawful force.

REQUEST:
I request that this statement be formally recorded in the station diary (OB/FIR), that any CCTV footage/witness accounts be secured, and that an investigation be conducted.

Sincerely,
[Your Name]
\`\`\``;
    }
  }

  // Handle "ab kya karu?" / "what should I do now?" / "iske baad kya hoga?"
  if (recentTopic === "eviction" || recentTopic === "rent_increase") {
    return `Based on your previous query about your rent/eviction issue, here are your immediate next steps:

1. Send the Formal Objection Letter:
Deliver a written objection letter to your landlord stating that the short notice violates statutory legal minimums (30-90 days).

2. Maintain Evidence:
Keep original copies of the notice, rent receipts, lease agreement, and any SMS/WhatsApp messages.

3. Police Entry (OB) if Harassed:
If the landlord threatens a lockout or utility disconnection, report immediately to the nearest police station to get an Occurrence Book (OB) entry.

4. File at Rent Tribunal:
If the landlord refuses to withdraw the invalid notice, apply for an emergency protection injunction at the Rent Restriction Tribunal.`;
  }

  if (recentTopic === "unpaid_salary" || recentTopic === "job_termination") {
    return `Based on your previous employment query, here are your immediate next steps:

1. Serve a Written Demand Letter:
Send a formal letter giving management 7 to 14 days to disburse your full unpaid wages and terminal dues.

2. Report to the Labor Officer:
If payment is not received, submit a formal dispute to your local County Labor Office for free mediation.

3. File Suit in Court:
If mediation fails, file a claim at the Employment and Labor Relations Court to recover wages plus statutory interest and damages.`;
  }

  if (recentTopic === "self_defence") {
    return `Based on your previous self-defence query, here are your immediate next steps:

1. Proportionality Rule Warning (CRITICAL MANDATORY CAVEAT):
⚠️ The force used must match the threat. Using excessive/deadly force against a minor threat can turn you from victim to accused.

2. Stop Force Immediately:
Stop applying force the moment the threat or attack ends. Retaliating after danger has passed is treated as a separate offence.

3. Immediate Police Report (OB/FIR):
Report the incident to the nearest police station immediately and obtain an official FIR/OB entry.

4. Evidence Preservation:
Preserve any medical records, photos of injuries, witness contacts, or CCTV footage proving you acted in self-defence.`;
  }

  return `Based on our conversation history, your next step is to prepare written documentation (demand letter or formal objection), gather relevant contracts and receipts, and seek mediation through the local legal officer or tribunal.

Would you like me to generate a formal response letter template for you?`;
}

function loadExternalLegalDataset() {
  try {
    const datasetPath = path.join(__dirname, "../data/legalDataset.json");
    const raw = fs.readFileSync(datasetPath, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((entry) => entry && entry.id !== "greetings_help")
      : [];
  } catch (err) {
    console.warn("Could not load legalDataset.json:", err.message);
    return [];
  }
}

const externalLegalDataset = loadExternalLegalDataset();

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function scoreKeywords(cleanQuery, queryTokens, keywords = []) {
  let score = 0;
  for (const kw of keywords) {
    const lowerKw = String(kw || "").toLowerCase().trim();
    if (!lowerKw) continue;

    // Exact phrase / word-boundary match (prevents e.g. "rent" matching "different")
    const phraseRegex = new RegExp(`\\b${escapeRegex(lowerKw)}\\b`, "i");
    if (phraseRegex.test(cleanQuery)) {
      score += lowerKw.includes(" ") ? 15 : 12;
      continue;
    }

    // Safe stem/token matching for multi-word keywords or >=4-char roots
    const kwTokens = lowerKw.split(/\s+/).filter((t) => t.length > 2);
    for (const kwToken of kwTokens) {
      for (const qToken of queryTokens) {
        if (qToken === kwToken) {
          score += 5;
        } else if (
          kwToken.length >= 4 &&
          qToken.length >= 4 &&
          (qToken.startsWith(kwToken) || kwToken.startsWith(qToken)) &&
          Math.abs(qToken.length - kwToken.length) <= 4
        ) {
          score += 4;
        }
      }
    }
  }
  return score;
}

function formatDatasetEntryAnswer(entry) {
  const parts = [`**${entry.title}**`];
  if (entry.applicable_laws) {
    parts.push(`*Applicable Laws:* ${entry.applicable_laws}`);
  }
  if (entry.summary) {
    parts.push(entry.summary);
  }
  if (entry.details) {
    parts.push(entry.details);
  }
  if (Array.isArray(entry.action_steps) && entry.action_steps.length > 0) {
    parts.push(
      `**Key Action Steps:**\n${entry.action_steps.map((s) => `• ${s}`).join("\n")}`
    );
  }
  return parts.join("\n\n");
}

function findKnowledgeBaseCandidates(query) {
  const cleanQuery = query.toLowerCase().trim();
  const queryTokens = cleanQuery
    .replace(/[^\w\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2);

  const candidates = [];

  for (const item of legalKnowledgeBase) {
    const score = scoreKeywords(cleanQuery, queryTokens, item.keywords);
    if (score > 0) {
      candidates.push({
        score,
        title: item.title || item.intent,
        answerText: item.answer(query),
      });
    }
  }

  for (const entry of externalLegalDataset) {
    const score = scoreKeywords(cleanQuery, queryTokens, entry.keywords);
    if (score > 0) {
      candidates.push({
        score,
        title: entry.title || entry.id,
        answerText: formatDatasetEntryAnswer(entry),
      });
    }
  }

  candidates.sort((a, b) => b.score - a.score);
  return candidates;
}

function findHistoryKnowledgeContext(history = []) {
  if (!Array.isArray(history) || history.length === 0) return [];
  const combinedRecentUserText = history
    .slice(-8)
    .filter((m) => m && m.sender !== "AI" && m.message)
    .map((m) => m.message)
    .join(" ");

  if (!combinedRecentUserText.trim()) return [];
  return findKnowledgeBaseCandidates(combinedRecentUserText)
    .filter((c) => c.score >= 8)
    .slice(0, 2);
}

function isFollowUpConversation(cleanQuery, history = []) {
  if (!Array.isArray(history) || history.length === 0) return false;
  return (
    /\b(this|that|it|they|them|he|she|him|her|same|above|previous|my case|my issue)\b/i.test(cleanQuery) ||
    /\b(what if|what next|what else|how do i|can i|will they|should i|tell me more|explain|refuse|refuses|anonymous|privacy)\b/i.test(
      cleanQuery
    )
  );
}

function mergeKnowledgeContexts(primary = [], secondary = []) {
  const seen = new Set();
  const merged = [];
  for (const item of [...primary, ...secondary]) {
    if (!item || seen.has(item.title)) continue;
    seen.add(item.title);
    merged.push(item);
    if (merged.length >= 3) break;
  }
  return merged;
}

async function queryGroqAI(query, history = [], kbContext = []) {
  try {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) return null;

    const kbContextBlock =
      kbContext.length > 0
        ? `\n\nVerified Knowledge Base Context (use this as primary source of truth when relevant):\n${kbContext
            .map((c, idx) => `--- Entry ${idx + 1}: ${c.title} ---\n${c.answerText}`)
            .join("\n\n")}`
        : "\n\nNo direct match was found in the local Knowledge Base.";

    const messages = [
      {
        role: "system",
        content:
          "You are an accurate, compassionate, and professional AI Legal Aid Assistant. Follow these strict rules:\n" +
          "1. Use the previous conversation history to understand context and answer follow-up questions seamlessly without repeating everything already stated.\n" +
          "2. Answer ONLY what is directly relevant and important to the user's question using clear bullet points or numbered steps.\n" +
          "3. Do NOT hallucinate: never invent statutory section numbers, case citations, exact fine amounts, court deadlines, or phone numbers unless you are certain or they appear in the Verified Knowledge Base Context.\n" +
          "4. If a detail depends on local jurisdiction or specific facts not provided, state that clearly instead of guessing.\n" +
          "5. If the user expresses distress, trauma, or self-harm, respond with empathy, discourage self-harm, and prioritize immediate safety and verified support resources.\n" +
          "6. If the query is unrelated to law or unclear, briefly state that you only provide legal aid guidance and ask them to clarify." +
          kbContextBlock,
      },
    ];

    if (history && Array.isArray(history) && history.length > 0) {
      for (const h of history.slice(-10)) {
        const content = String(h.message || "").trim();
        if (!content) continue;
        messages.push({
          role: h.sender === "AI" ? "assistant" : "user",
          content: content.length > 1200 ? content.slice(0, 1200) + "..." : content,
        });
      }
    }

    messages.push({ role: "user", content: query });

    const modelsToTry = ["openai/gpt-oss-120b", "openai/gpt-oss-20b", "qwen/qwen3.8-27b"];

    for (const modelName of modelsToTry) {
      try {
        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: modelName,
            messages: messages,
            temperature: 0,
          }),
        });

        if (response.ok) {
          const data = await response.json();
          if (data.choices && data.choices[0] && data.choices[0].message) {
            return data.choices[0].message.content;
          }
        } else {
          const errText = await response.text();
          console.error(`Groq API (${modelName}) Non-OK response:`, response.status, errText);
        }
      } catch (err) {
        console.error(`Groq API (${modelName}) error:`, err.message);
      }
    }
  } catch (err) {
    console.error("Groq AI Fallback error:", err.message);
  }
  return null;
}

async function searchLegalDataset(query, history = []) {
  if (!query || typeof query !== "string") {
    return getDetailedGreeting();
  }

  const cleanQuery = query.toLowerCase().trim();

  // 1. Highest priority: Self-harm / Suicide crisis intervention (context-aware from chat history)
  if (isSelfHarmOrSuicideQuery(cleanQuery)) {
    return getSelfHarmCrisisResponse(history);
  }

  // 2. Check for explicit short multi-turn follow-up templates
  const followUpResponse = handleFollowUpQuery(cleanQuery, history);
  if (followUpResponse) {
    return followUpResponse;
  }

  // 3. Handle standalone Greetings explicitly
  if (isGreeting(cleanQuery)) {
    return getDetailedGreeting();
  }

  // 4. Handle Gibberish / Invalid random input
  if (isGibberish(cleanQuery)) {
    return getInvalidQueryResponse(query);
  }

  // 5. Score against verified Knowledge Base (current query + prior conversation context)
  const candidates = findKnowledgeBaseCandidates(query);
  const bestMatch = candidates[0];
  const historyCandidates = findHistoryKnowledgeContext(history);
  const kbContext = mergeKnowledgeContexts(
    candidates.filter((c) => c.score >= 4).slice(0, 2),
    historyCandidates
  );

  // If this is a conversational follow-up using prior chat history, let grounded Groq AI (temp=0)
  // synthesize a tailored response using previous history + verified KB context first.
  if (isFollowUpConversation(cleanQuery, history)) {
    const contextualAiAnswer = await queryGroqAI(query, history, kbContext);
    if (contextualAiAnswer) {
      return contextualAiAnswer;
    }
  }

  // Return verified Knowledge Base answer directly when there is a strong standalone match
  if (bestMatch && bestMatch.score >= 10) {
    return bestMatch.answerText;
  }

  // 6. Fallback to grounded Groq AI (temperature = 0) with chat history & top KB context
  const aiAnswer = await queryGroqAI(query, history, kbContext);
  if (aiAnswer) {
    return aiAnswer;
  }

  // 7. If Groq is unavailable and history had a matching legal topic, offer context-aware next steps
  if (historyCandidates.length > 0 && isFollowUpConversation(cleanQuery, history)) {
    return historyCandidates[0].answerText;
  }

  // Fallback for unclear / unrecognized queries
  return getInvalidQueryResponse(query);
}

function getDetailedGreeting() {
  return `Hello! Welcome to the AI Legal Aid Assistant. 👋

I am here to provide clear, accurate legal guidance, statutory rights information, and recommended action steps.

Here are the main legal topics you can ask me about:

1. 🏠 Tenancy & Housing Rights:
   • "What are my rights if my landlord increases rent without notice?"
   • "Can my landlord lock me out for delayed rent?"

2. 💼 Employment & Workplace Law:
   • "What steps should I take if my employer refuses to pay my overdue salary?"
   • "What is the legal notice period for job termination?"

3. 🚜 Land & Property Disputes:
   • "How do I resolve a land boundary dispute with a neighbor?"
   • "What is the legal process to verify land title ownership?"

4. 👨‍👩‍👧 Family Law & Child Support:
   • "How is child custody and maintenance decided?"
   • "What are my legal rights regarding matrimonial property?"

5. 🚔 Criminal Law & Police Rights:
   • "What are my constitutional rights upon police arrest?"
   • "How does cash bail and the 24-hour court rule work?"

6. 🛡️ Self-Defence & Personal Safety:
   • "What are my legal rights if I defend myself from an attack?"
   • "Can I be charged for hitting someone back in self-defence?"

Please feel free to type your legal question below!`;
}

function getInvalidQueryResponse(userQuery) {
  return `I could not recognize a valid legal question in your message ("${userQuery.trim()}"). ⚠️

Please type a valid legal question or select one of the following topics:

• "My employer has not paid my salary. What should I do?"
• "Can my landlord increase rent without written notice?"
• "What are my rights if I am arrested by police?"
• "How do I handle a land boundary dispute?"
• "What is the legal procedure for child custody?"

Type "hello" anytime to view the full list of legal assistance topics!`;
}

module.exports = {
  searchLegalDataset,
};
