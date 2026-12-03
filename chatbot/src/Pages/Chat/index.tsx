import { useParams } from "react-router-dom";
import React, { useState, ChangeEvent, useEffect, KeyboardEvent, useRef } from "react";
import { IoIosSend } from "react-icons/io";
import { IoPersonCircleOutline } from "react-icons/io5";
import { PiSpinnerGap, PiPaperclipBold, PiFilePdfBold, PiXBold, PiTrashBold } from "react-icons/pi";
import { useAppDispatch, useAppSelector } from "../../hooks/redux-hooks";
import { getMessages, sendMessage, uploadDocument, deleteChat } from "../../slices/messagesSlice";
import { Messages, User } from "../../myTypes";
import toast from "react-hot-toast";

import { FormattedMessage } from "../../Components/FormattedMessage";

const Chat: React.FC = () => {
  const userString = localStorage.getItem("userInfo");
  const user: User | null = userString ? JSON.parse(userString) : null;

  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Messages[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const latestAssistantRef = useRef<HTMLDivElement>(null);
  const shouldScrollToAssistantRef = useRef<boolean>(false);
  const hasInitialScrolledRef = useRef<boolean>(false);
  const { id } = useParams();
  const dispatch = useAppDispatch();

  const activeChatId = id || user?.chatId || "default";

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setQuestion(e.target.value);
  };

  const sendIsLoading = useAppSelector((state) => state.message.status);

  async function fetchData() {
    try {
      const action = await dispatch(getMessages({ url: activeChatId }));
      if (getMessages.fulfilled.match(action)) {
        const messagesDb = action.payload;
        if (Array.isArray(messagesDb)) {
          setMessages(messagesDb);
        }
      }
    } catch (error) {
      toast.error("An error occurred while getting conversation");
    }
  }

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 10 * 1024 * 1024) {
        toast.error("File size exceeds 10MB limit.");
        return;
      }
      setSelectedFile(file);
    }
  };

  const clearSelectedFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSend = async (overrideText?: string) => {
    const textToSend = overrideText || question;
    if (selectedFile) {
      shouldScrollToAssistantRef.current = true;
      const promptText = textToSend.trim() || "Analyze this document and tell me my rights";
      const fileName = selectedFile.name;
      const fileSize = (selectedFile.size / 1024).toFixed(1);

      // Optimistic user display
      setMessages((prev) => [
        ...prev,
        {
          sender: user ? user.email : "anonymous",
          message: `📎 Uploaded Document: "${fileName}" (${fileSize} KB)\nPrompt: ${promptText}`,
        },
      ]);

      const fileToUpload = selectedFile;
      clearSelectedFile();
      setQuestion("");

      if (activeChatId) {
        toast.loading("Extracting and analyzing document...", { id: "doc-loading" });
        const action = await dispatch(
          uploadDocument({
            file: fileToUpload,
            userPrompt: promptText,
            chatId: activeChatId,
            sender: user ? user.email : "anonymous",
          })
        );
        toast.dismiss("doc-loading");
        if (uploadDocument.fulfilled.match(action)) {
          fetchData();
        } else {
          toast.error("Failed to analyze uploaded document.");
        }
      }
    } else if (textToSend.trim() !== "") {
      shouldScrollToAssistantRef.current = true;
      const currentQuestion = textToSend;
      setMessages((prev) => [
        ...prev,
        { sender: user ? user.email : "anonymous", message: currentQuestion },
      ]);
      setQuestion("");

      if (activeChatId) {
        const action = await dispatch(
          sendMessage({
            sender: user ? user.email : "anonymous",
            message: currentQuestion,
            chatId: activeChatId,
          })
        );
        if (sendMessage.fulfilled.match(action)) {
          fetchData();
        }
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

  const handleDeleteChat = async () => {
    if (!activeChatId || isDeleting) return;
    setIsDeleting(true);
    try {
      const action = await dispatch(deleteChat(activeChatId));
      if (deleteChat.fulfilled.match(action)) {
        setMessages([]);
        setShowDeleteConfirm(false);
        toast.success("Chat deleted successfully");
      } else {
        toast.error("Failed to delete chat");
      }
    } catch (error) {
      toast.error("Failed to delete chat");
    } finally {
      setIsDeleting(false);
    }
  };

  useEffect(() => {
    fetchData();

    // Auto-send query if user navigated from Landing Page Hero Card
    const pendingQuery = sessionStorage.getItem("pending_initial_query");
    if (pendingQuery) {
      sessionStorage.removeItem("pending_initial_query");
      handleSend(pendingQuery);
    }
  }, []);

  useEffect(() => {
    if (sendIsLoading === "loading" && shouldScrollToAssistantRef.current) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
      return;
    }

    if (messages.length === 0) return;

    const lastMessage = messages[messages.length - 1];
    if (shouldScrollToAssistantRef.current && lastMessage?.sender === "AI") {
      shouldScrollToAssistantRef.current = false;
      hasInitialScrolledRef.current = true;
      latestAssistantRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else if (!hasInitialScrolledRef.current) {
      hasInitialScrolledRef.current = true;
      messagesEndRef.current?.scrollIntoView({ behavior: "auto", block: "end" });
    }
  }, [messages, sendIsLoading]);

  return (
    <div className="relative min-h-[calc(100vh-100px)] flex flex-col justify-between pb-32 bg-[#0f0f12]">
      {/* Chat Assistant Header Bar */}
      <div className="sticky top-[70px] z-30 flex items-center justify-between px-2 md:px-6 py-3 border-b border-white/10 bg-[#0f0f12]/95 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <h2 className="font-serif-legal font-bold text-white text-base md:text-lg tracking-tight">
            Chat Assistant
          </h2>
          <span className="px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-medium">
            {messages.length} {messages.length === 1 ? "message" : "messages"}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowDeleteConfirm(true)}
          disabled={messages.length === 0 || isDeleting}
          title={messages.length === 0 ? "No messages to delete" : "Delete chat"}
          aria-label="Delete chat"
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
            messages.length === 0 || isDeleting
              ? "border-white/10 bg-[#17171c] text-slate-600 cursor-not-allowed"
              : "border-rose-500/30 bg-rose-950/30 text-rose-400 hover:bg-rose-950/60 hover:border-rose-400/60 active:scale-95 cursor-pointer"
          }`}
        >
          <PiTrashBold className="w-4 h-4" />
          <span className="hidden sm:inline">Delete Chat</span>
        </button>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">
          <div className="w-full max-w-sm rounded-2xl bg-[#17171c] border border-amber-500/30 p-5 shadow-2xl">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-rose-950/60 border border-rose-500/30 flex items-center justify-center text-rose-400">
                <PiTrashBold className="w-5 h-5" />
              </div>
              <h3 className="text-white font-semibold text-base">Delete Chat History?</h3>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed mb-5">
              This will permanently clear all messages in this chat session. This action cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
                disabled={isDeleting}
                className="px-4 py-2 rounded-xl border border-white/10 bg-white/5 text-slate-300 text-sm font-medium hover:bg-white/10 transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteChat}
                disabled={isDeleting}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white text-sm font-semibold hover:bg-rose-500 active:scale-95 transition-all cursor-pointer disabled:opacity-60"
              >
                {isDeleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex-grow overflow-y-auto px-2 md:px-6 py-4 space-y-4">
        {messages.map((message, index) => (
          <React.Fragment key={index}>
            {/* User Message Bubble */}
            {message.sender !== "AI" && (
              <div className="flex items-start justify-end gap-2 mb-3">
                <div
                  style={{
                    backgroundColor: "#242428",
                    color: "#ffffff",
                    padding: "12px 18px",
                    borderRadius: "18px",
                    borderTopRightRadius: "4px",
                    maxWidth: "75%",
                    whiteSpace: "pre-line",
                    lineHeight: "1.65",
                    fontSize: "15px",
                    border: "1px solid rgba(212, 175, 55, 0.35)",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.4)",
                  }}
                >
                  {message.message}
                </div>
                <IoPersonCircleOutline className="w-9 h-9 text-amber-400 flex-shrink-0 mt-1" />
              </div>
            )}

            {/* AI Assistant Message Bubble */}
            {message.sender === "AI" && (
              <div
                ref={index === messages.length - 1 ? latestAssistantRef : null}
                style={{ scrollMarginTop: "145px" }}
                className="flex items-start justify-start gap-3 mb-3"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-gold p-0.5 shadow-gold flex-shrink-0 mt-1 flex items-center justify-center overflow-hidden">
                  <img
                    src="/advoc_ai_logo.jpg"
                    alt="Advoc AI Logo"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <div
                  style={{
                    backgroundColor: "#17171c",
                    color: "#ffffff",
                    padding: "18px 22px",
                    borderRadius: "18px",
                    borderTopLeftRadius: "4px",
                    maxWidth: "85%",
                    lineHeight: "1.7",
                    fontSize: "15px",
                    border: "1px solid rgba(212, 175, 55, 0.2)",
                    boxShadow: "0 6px 22px rgba(0,0,0,0.5)",
                  }}
                >
                  <FormattedMessage content={message.message.toString()} />
                </div>
              </div>
            )}
          </React.Fragment>
        ))}

        {/* Loading Spinner Indicator */}
        {sendIsLoading === "loading" && (
          <div className="flex items-center justify-start gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-gradient-gold p-0.5 shadow-gold flex-shrink-0 flex items-center justify-center overflow-hidden">
              <img
                src="/advoc_ai_logo.jpg"
                alt="Advoc AI Logo"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div
              style={{
                backgroundColor: "#17171c",
                padding: "14px 22px",
                borderRadius: "18px",
                borderTopLeftRadius: "4px",
                border: "1px solid rgba(212, 175, 55, 0.25)",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                color: "#e2e8f0",
                fontSize: "14px",
              }}
            >
              <PiSpinnerGap className="w-6 h-6 text-amber-400 animate-spin" />
              <span>Analyzing legal query & statutory provisions...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} className="h-2" />
      </div>

      {/* Input Bar & File Upload Container */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 p-2 flex flex-col gap-2 justify-center w-full max-w-2xl px-4 z-50">
        {/* Selected File Preview Badge */}
        {selectedFile && (
          <div
            style={{
              backgroundColor: "#17171c",
              border: "1px solid rgba(212, 175, 55, 0.4)",
              borderRadius: "12px",
              padding: "10px 14px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              color: "#ffffff",
              fontSize: "13px",
              boxShadow: "0 6px 18px rgba(0,0,0,0.6)",
            }}
          >
            <div className="flex items-center gap-2 overflow-hidden">
              <PiFilePdfBold className="w-5 h-5 text-amber-400 flex-shrink-0" />
              <span className="truncate font-medium text-amber-200">{selectedFile.name}</span>
              <span className="text-slate-400 text-xs">
                ({(selectedFile.size / 1024).toFixed(1)} KB)
              </span>
            </div>
            <button
              onClick={clearSelectedFile}
              className="text-slate-400 hover:text-rose-400 p-1 rounded-full transition-all cursor-pointer"
              type="button"
            >
              <PiXBold className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Input Bar with Attachment Button */}
        <div className="flex flex-row gap-2.5 w-full items-center">
          {/* Hidden File Input */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileSelect}
            accept=".pdf,.png,.jpg,.jpeg"
            style={{ display: "none" }}
          />

          {/* Attach / Upload Icon Button */}
          <button
            onClick={() => fileInputRef.current?.click()}
            title="Upload a document (eviction notice, contract, termination letter, etc.)"
            style={{
              backgroundColor: "#17171c",
              color: "#f6e07a",
              border: "1px solid rgba(212, 175, 55, 0.3)",
              borderRadius: "14px",
              padding: "13px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 14px rgba(0,0,0,0.5)",
            }}
            className="hover:border-amber-400 active:scale-95 transition-all flex-shrink-0"
            type="button"
          >
            <PiPaperclipBold className="w-6 h-6 text-amber-300" />
          </button>

          {/* Text Input */}
          <input
            type="text"
            placeholder={
              selectedFile
                ? "What do you want to know about this document? (Default: Analyze & tell me my rights)"
                : "Ask a legal question..."
            }
            style={{
              backgroundColor: "#121215",
              color: "#ffffff",
              border: "1px solid rgba(212, 175, 55, 0.25)",
              outline: "none",
              borderRadius: "14px",
              padding: "13px 20px",
              fontSize: "15px",
              flexGrow: 1,
              boxShadow: "0 4px 16px rgba(0,0,0,0.6)",
            }}
            className="focus:border-amber-400 transition-all placeholder:text-slate-500"
            value={question}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
          />

          {/* Gold Send Button */}
          <button
            style={{
              border: "none",
              borderRadius: "14px",
              padding: "13px 22px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            className="bg-gradient-gold text-black shadow-gold font-bold hover:opacity-95 active:scale-95 transition-all flex-shrink-0"
            onClick={() => handleSend()}
            type="button"
          >
            <IoIosSend className="w-6 h-6 text-black" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
