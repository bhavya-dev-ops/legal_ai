const router = require("express").Router();
const multer = require("multer");
const Message = require("../models/message.model");
const rateLimitAndAuthMiddleware = require("../middleware/rateLimitAndAuthMiddleware");
const { searchLegalDataset } = require("../services/legalKnowledgeBase");
const { extractTextFromDocument } = require("../services/documentProcessor");
const { analyzeLegalDocument } = require("../services/documentAnalyzer");

// Configure multer for file uploads in memory
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
});

// Local Sentiment analysis helper
const sentimentAnalyzer = async (message) => {
  const lowerMsg = (message || "").toLowerCase();
  if (
    lowerMsg.includes("threat") ||
    lowerMsg.includes("kill") ||
    lowerMsg.includes("violence") ||
    lowerMsg.includes("abuse") ||
    lowerMsg.includes("emergency") ||
    lowerMsg.includes("assault") ||
    lowerMsg.includes("rape") ||
    lowerMsg.includes("suicide") ||
    lowerMsg.includes("sucide") ||
    lowerMsg.includes("self harm") ||
    lowerMsg.includes("self-harm")
  ) {
    return "High Risk";
  } else if (
    lowerMsg.includes("evict") ||
    lowerMsg.includes("sue") ||
    lowerMsg.includes("court") ||
    lowerMsg.includes("stolen") ||
    lowerMsg.includes("fraud") ||
    lowerMsg.includes("fired") ||
    lowerMsg.includes("arrest")
  ) {
    return "Moderate";
  }
  return "Casual";
};

// In-memory fallback storage when MongoDB is not running
const inMemoryMessages = [];

const saveMessageHelper = async (msgObj) => {
  try {
    const newMsg = new Message(msgObj);
    return await newMsg.save();
  } catch (err) {
    const fallbackMsg = { ...msgObj, createdAt: new Date() };
    inMemoryMessages.push(fallbackMsg);
    return fallbackMsg;
  }
};

const getMessagesHelper = async (chatId) => {
  try {
    const dbMessages = await Message.find({ chatId }).sort({ createdAt: 1 });
    if (dbMessages && dbMessages.length > 0) {
      return dbMessages;
    }
  } catch (err) {
    // Fall back to memory
  }
  return inMemoryMessages.filter((m) => m.chatId === chatId);
};

const deleteMessagesHelper = async (chatId) => {
  let deletedCount = 0;

  for (let i = inMemoryMessages.length - 1; i >= 0; i--) {
    if (inMemoryMessages[i].chatId === chatId) {
      inMemoryMessages.splice(i, 1);
      deletedCount += 1;
    }
  }

  try {
    const result = await Message.deleteMany({ chatId });
    if (result && typeof result.deletedCount === "number") {
      deletedCount += result.deletedCount;
    }
  } catch (err) {
    // Fall back to memory only
  }

  return deletedCount;
};

// Handle sending a text message with Multi-Turn Conversation Memory Context
router.post("/send", rateLimitAndAuthMiddleware, async (req, res) => {
  try {
    const context = req.body.message;
    const chatId = req.body.chatId;
    const sender = req.body.sender || "anonymous";

    console.log(`Received message for chatId [${chatId}]:`, context);

    // 1. Fetch last 10 messages from conversation history for context
    let previousHistory = [];
    if (chatId) {
      try {
        previousHistory = await getMessagesHelper(chatId);
        if (previousHistory.length > 10) {
          previousHistory = previousHistory.slice(-10);
        }
      } catch (err) {
        previousHistory = [];
      }
    }

    const sentiment = await sentimentAnalyzer(context);

    // 2. Save user message to database / memory fallback
    await saveMessageHelper({
      sender: sender,
      message: context,
      chatId: chatId,
      recepient: "AI",
      sentiment: sentiment,
    });

    // 3. Query legal dataset passing the conversation history context
    let aiResponse = "";
    try {
      aiResponse = await searchLegalDataset(context, previousHistory);
    } catch (err) {
      console.error("Error executing searchLegalDataset:", err);
      aiResponse = "Something went wrong, please try again.";
    }

    // 4. Save response to database / memory fallback
    await saveMessageHelper({
      sender: "AI",
      message: aiResponse,
      chatId: chatId,
      recepient: sender,
    });

    return res.status(200).send({ data: aiResponse });
  } catch (e) {
    console.error("Error in /send endpoint:", e);
    return res.status(200).send({
      data: "Something went wrong, please try again.",
    });
  }
});

// Handle Document Upload and Extraction Pipeline
router.post(
  "/upload-document",
  rateLimitAndAuthMiddleware,
  upload.single("document"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).send({ message: "No document file attached." });
      }

      const file = req.file;
      const userPrompt = req.body.userPrompt || "Analyze this document and tell me my rights";
      const chatId = req.body.chatId;
      const sender = req.body.sender || "anonymous";

      console.log(`Processing uploaded document "${file.originalname}" (${file.mimetype})...`);

      // 1. Save user upload message in MongoDB / memory fallback
      const userMessageText = `📎 Uploaded Document: "${file.originalname}" (${(file.size / 1024).toFixed(1)} KB)\nPrompt: ${userPrompt}`;
      await saveMessageHelper({
        sender: sender,
        message: userMessageText,
        chatId: chatId,
        recepient: "AI",
        sentiment: "Moderate",
      });

      // 2. Extract Text from PDF or Image (OCR with Groq fallback)
      let extractedText = null;
      try {
        extractedText = await extractTextFromDocument(
          file.buffer,
          file.mimetype,
          file.originalname
        );
      } catch (err) {
        console.error("Document text extraction error:", err);
        extractedText = null;
      }

      // 3. Analyze Document with Legal Knowledge Base
      let analysisResult = "";
      try {
        analysisResult = analyzeLegalDocument(
          extractedText,
          userPrompt,
          file.originalname
        );
      } catch (err) {
        console.error("Error in analyzeLegalDocument:", err);
        analysisResult = "Something went wrong, please try again.";
      }

      // 4. Save AI Analysis in MongoDB / memory fallback
      await saveMessageHelper({
        sender: "AI",
        message: analysisResult,
        chatId: chatId,
        recepient: sender,
      });

      return res.status(200).send({ data: analysisResult });
    } catch (error) {
      console.error("Error in document upload route:", error);
      return res.status(200).send({
        data: "Something went wrong, please try again.",
      });
    }
  }
);

// Formal Legal Document Generator Helper
const generateFormalLegalDocument = (documentType, formData) => {
  const {
    name = "[Your Name]",
    address = "[Your Address]",
    recipientName = "[Recipient Name]",
    recipientAddress = "[Recipient Address]",
    incidentDate = "[Date of Incident/Notice]",
    amount = "",
    description = "",
    resolutionDeadline = "14",
  } = formData || {};

  const currentDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  let subject = "";
  let legalCitation = "";
  let statementOfFacts = "";
  let explicitDemand = "";

  switch (documentType) {
    case "Rent Increase Objection Letter":
      subject = "FORMAL OBJECTION TO UNLAWFUL RENT INCREASE NOTICE";
      legalCitation = "Landlord and Tenant Act (Cap 301) and Rent Restriction Regulations";
      statementOfFacts = `I am writing in formal response to the rent increase notice dated ${incidentDate} regarding the premises occupied at ${address}. The proposed rent adjustment${amount ? ` of ${amount}` : ""} fails to adhere to the mandatory statutory notice period of 30 to 90 days required under the law. ${description ? `\n\nSpecific Incident Details:\n${description}` : ""}`;
      explicitDemand = `I formally demand that you immediately rescind the proposed rent increase and maintain the current agreed rental rate until full statutory compliance is met.`;
      break;

    case "Illegal Eviction Complaint":
      subject = "FORMAL NOTICE & DEMAND TO CEASE UNLAWFUL EVICTION THREATS";
      legalCitation = "Landlord and Tenant Act (Cap 301) and Distress for Rent Act (Cap 293)";
      statementOfFacts = `This letter serves as formal notice regarding the eviction threats/lockout notice issued on ${incidentDate} concerning premises at ${address}. Be advised that under the law, evictions, changed locks, or utility disconnections without a valid court eviction order are strictly illegal. ${description ? `\n\nSpecific Incident Details:\n${description}` : ""}`;
      explicitDemand = `I demand that you immediately cease all illegal eviction actions, refrain from interfering with peaceful possession of the property, and provide written confirmation of compliance.`;
      break;

    case "Unpaid Salary Demand Letter":
      subject = "FORMAL DEMAND FOR OVERDUE SALARY AND ACCRUED REMUNERATION";
      legalCitation = "Employment Act (No. 11 of 2007), Sections 17 & 18";
      statementOfFacts = `I am writing to formally demand the payment of outstanding wages owed to me for my service at ${recipientName}. As of ${incidentDate}, the total unpaid remuneration accumulated is ${amount || "the full agreed salary"}. ${description ? `\n\nSpecific Details of Unpaid Wages:\n${description}` : ""}`;
      explicitDemand = `I demand full disbursement of the outstanding amount (${amount || "unpaid salary"}) into my bank account within ${resolutionDeadline} days of receipt of this notice.`;
      break;

    case "Wrongful Termination Complaint":
      subject = "NOTICE OF UNFAIR DISMISSAL & DEMAND FOR STATUTORY TERMINAL DUES";
      legalCitation = "Employment Act (No. 11 of 2007), Sections 35, 41, and 45";
      statementOfFacts = `I write regarding the termination of my employment communicated on ${incidentDate}. The termination failed to afford me statutory 28-day notice (or pay in lieu), a written explanation, or a disciplinary hearing, violating principles of natural justice and statutory labor laws. ${description ? `\n\nIncident Background:\n${description}` : ""}`;
      explicitDemand = `I demand written confirmation within ${resolutionDeadline} days detailing the breakdown and payment schedule for my full terminal dues, accrued leave payout, notice pay, and Certificate of Service.`;
      break;

    case "Land Boundary Dispute Application":
      subject = "FORMAL NOTICE OF LAND BOUNDARY DISPUTE & REQUEST FOR SURVEY";
      legalCitation = "Environment and Land Court Act & Land Registration Act (Section 18 & 19)";
      statementOfFacts = `This application concerns the land boundary dispute and encroaching activities noted on ${incidentDate} at property located at ${address}. ${amount ? `Disputed boundary size/value: ${amount}.` : ""} ${description ? `\n\nDescription of Dispute:\n${description}` : ""}`;
      explicitDemand = `I request that you cease any construction or encroachment on the disputed portion immediately, pending official boundary re-establishment by a licensed surveyor and the Land Registrar.`;
      break;

    case "Child Maintenance Application":
      subject = "FORMAL DEMAND FOR CHILD MAINTENANCE & PARENTAL SUPPORT";
      legalCitation = "Children Act (No. 8 of 2001 / 2022) and Article 53 of the Constitution";
      statementOfFacts = `I am writing to request formal financial support for child care obligations established since ${incidentDate}. Both parents bear equal statutory responsibility to provide shelter, education, food, and medical expenses. ${amount ? `Monthly support contribution required: ${amount}.` : ""} ${description ? `\n\nDetails of Child Needs:\n${description}` : ""}`;
      explicitDemand = `I request that you execute a formal Child Support & Maintenance Agreement or disburse the monthly contribution of ${amount || "agreed maintenance amount"} within ${resolutionDeadline} days.`;
      break;

    case "Consumer Refund Demand Letter":
      subject = "FORMAL DEMAND FOR CONSUMER REFUND & DEFECTIVE PRODUCT COMPENSATION";
      legalCitation = "Consumer Protection Act (No. 46 of 2012)";
      statementOfFacts = `I am writing regarding the purchase/service transaction conducted on ${incidentDate} with ${recipientName}. The item/service provided was defective or failed to meet statutory merchantable quality standards. ${amount ? `Total transaction amount: ${amount}.` : ""} ${description ? `\n\nProduct/Service Defects:\n${description}` : ""}`;
      explicitDemand = `Under statutory implied warranty laws, I demand a full refund of ${amount || "the purchase price"} or immediate replacement of the product within ${resolutionDeadline} days.`;
      break;

    default:
      subject = "FORMAL LEGAL NOTICE & DEMAND";
      legalCitation = "Applicable Civil and Statutory Laws";
      statementOfFacts = `I am writing regarding the incident on ${incidentDate} at ${address}. ${description}`;
      explicitDemand = `I request your immediate written resolution to this matter within ${resolutionDeadline} days.`;
      break;
  }

  return `${name.toUpperCase()}
${address}

Date: ${currentDate}

TO:
${recipientName}
${recipientAddress}

RE: ${subject}

Dear Sir/Madam,

I am writing to bring to your attention a serious legal matter concerning events that transpired on ${incidentDate}.

STATEMENT OF FACTS:
${statementOfFacts}

RELEVANT LEGAL PROVISIONS:
Pursuant to the statutory provisions of the ${legalCitation}, all parties are bound to adhere strictly to statutory obligations. Any action taken in contravention of these legal standards constitutes a punishable statutory breach entitling the aggrieved party to remedies, damages, and costs.

FORMAL DEMAND:
In light of the foregoing legal provisions and statement of facts:
${explicitDemand}

TIME LIMIT FOR COMPLIANCE:
Please be advised that you are hereby given a period of ${resolutionDeadline} calendar days from the date of receipt of this notice to satisfy the demands set out herein.

Should you fail, refuse, or neglect to comply within the specified deadline of ${resolutionDeadline} days, I reserve the full legal right to initiate formal legal proceedings, including lodging a complaint with the relevant Authorities/Tribunal or Court without further notice to you, at your sole cost and risk.

I trust you will give this matter the immediate seriousness it warrants.

Yours faithfully,

_______________________
${name}
Contact / Representative`;
};

// Custom Legal Document AI Generator Helper
const generateCustomLegalDocumentAsync = async (formData) => {
  const {
    name = "[Your Name]",
    address = "[Your Address]",
    recipientName = "[Recipient Name]",
    recipientAddress = "[Recipient Address]",
    incidentDate = "[Date of Incident]",
    amount = "",
    description = "",
    resolutionDeadline = "14",
  } = formData || {};

  const currentDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  try {
    const apiKey = process.env.GROQ_API_KEY;
    if (apiKey) {
      const prompt = `The user has described the following legal issue in their own words: "${description}". First, identify which legal category this falls under (Tenancy, Employment, Land, Family, Criminal, Consumer, or General Civil Matter) and the most relevant applicable statutory laws. Then draft a formal legal letter using these facts:
- Sender Name: ${name}
- Sender Address: ${address}
- Recipient Name: ${recipientName}
- Recipient Address: ${recipientAddress}
- Date of Incident/Notice: ${incidentDate}
- Amount Involved: ${amount || "N/A"}
- Response Deadline: ${resolutionDeadline} days

Structure:
1. Sender Name (UPPERCASE) & Address at top
2. Date: ${currentDate}
3. TO: Recipient Name & Address
4. RE: FORMAL LEGAL NOTICE & DEMAND — [Subject based on issue]
5. Dear Sir/Madam,
6. STATEMENT OF FACTS: [Detailed statement of facts based on user's description]
7. RELEVANT LEGAL PROVISIONS: [Reference to the most relevant legal provision identified with statutory citations]
8. FORMAL DEMAND: [Clear demand]
9. TIME LIMIT FOR COMPLIANCE: [Warning giving ${resolutionDeadline} calendar days to comply, failing which formal legal proceedings will be initiated]
10. Polite closing & Signature block for ${name}`;

      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-120b",
          messages: [
            {
              role: "system",
              content:
                "You are a professional legal document generator. Output ONLY the clean, complete formal legal letter text. Do not use markdown asterisks (like **text**) or backticks. Use plain uppercase section titles (e.g., STATEMENT OF FACTS:, RELEVANT LEGAL PROVISIONS:, FORMAL DEMAND:).",
            },
            { role: "user", content: prompt },
          ],
          temperature: 0,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.choices && data.choices[0] && data.choices[0].message) {
          return data.choices[0].message.content.replace(/```[a-z]*\n?/gi, "").trim();
        }
      }
    }
  } catch (err) {
    console.error("Custom document generation LLM error:", err.message);
  }

  // Fallback if LLM is offline
  return `${name.toUpperCase()}
${address}

Date: ${currentDate}

TO:
${recipientName}
${recipientAddress}

RE: FORMAL LEGAL NOTICE & DEMAND — CUSTOM LEGAL DISPUTE

Dear Sir/Madam,

I am writing to formally bring to your attention a legal dispute concerning events that transpired on ${incidentDate}.

STATEMENT OF FACTS:
${description}
${amount ? `\nDisputed Amount / Financial Consideration: ${amount}` : ""}

RELEVANT LEGAL PROVISIONS:
Pursuant to applicable statutory laws and legal principles, all parties are legally bound to uphold contractual obligations, property rights, and civil duties. Any breach of statutory or common law obligations entitles the aggrieved party to seek legal remedies, damages, and costs.

FORMAL DEMAND:
In light of the foregoing facts and statutory obligations, I formally demand that you resolve this matter immediately and provide full written confirmation of compliance within ${resolutionDeadline} calendar days.

TIME LIMIT FOR COMPLIANCE:
Please be advised that you are given ${resolutionDeadline} calendar days from receipt of this notice to satisfy the demands set out herein. Failure to comply will leave me no choice but to initiate formal legal proceedings without further notice, at your sole cost and risk.

Yours faithfully,

_______________________
${name}
Contact / Representative`;
};

// Route for generating formal legal documents
router.post("/generate-document", rateLimitAndAuthMiddleware, async (req, res) => {
  try {
    const { documentType, formData, chatId, sender } = req.body;

    console.log(`Generating legal document "${documentType}" for sender [${sender}]...`);

    let generatedLetter = "";
    if (documentType === "Custom Legal Document" || documentType === "Custom") {
      generatedLetter = await generateCustomLegalDocumentAsync(formData);
    } else {
      generatedLetter = generateFormalLegalDocument(documentType, formData);
    }

    // Optionally record event in message log / memory
    if (chatId) {
      await saveMessageHelper({
        sender: sender || "anonymous",
        message: `📄 Generated Document: ${documentType}`,
        chatId: chatId,
        recepient: "AI",
        sentiment: "Casual",
      });
      await saveMessageHelper({
        sender: "AI",
        message: `Generated formal legal document: ${documentType}`,
        chatId: chatId,
        recepient: sender || "anonymous",
      });
    }

    return res.status(200).send({
      success: true,
      documentType,
      letter: generatedLetter,
    });
  } catch (error) {
    console.error("Error in /generate-document endpoint:", error);
    return res.status(500).send({
      success: false,
      message: "Failed to generate legal document.",
    });
  }
});

// Handle getting message history
router.get("/messages/:id", rateLimitAndAuthMiddleware, async (req, res) => {
  try {
    const id = req.params.id;
    const messages = await getMessagesHelper(id);
    return res.status(200).send({ data: messages });
  } catch (e) {
    console.error("Error getting messages:", e);
    return res.status(200).send({ data: [] });
  }
});

// Handle deleting all messages for a chat
router.delete("/messages/:id", rateLimitAndAuthMiddleware, async (req, res) => {
  try {
    const id = req.params.id;
    const deletedCount = await deleteMessagesHelper(id);
    return res.status(200).send({
      success: true,
      deletedCount,
      message: "Chat history deleted successfully.",
    });
  } catch (e) {
    console.error("Error deleting chat messages:", e);
    return res.status(500).send({
      success: false,
      message: "Failed to delete chat history.",
    });
  }
});

module.exports = router;
