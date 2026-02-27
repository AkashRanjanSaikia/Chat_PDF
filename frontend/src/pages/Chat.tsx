import { useState, useRef, useEffect } from "react";
import {
  Plus,
  MessageSquare,
  Upload,
  Send,
  User,
  Bot,
  LogOut,
  Menu,
  X,
  FileText,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

interface Message {
  id: string;
  role: "user" | "bot";
  content: string;
  timestamp: string;
}

interface ChatHistory {
  id: string;
  title: string;
  date: string;
}

const Chat = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [message, setMessage] = useState("");
  const [activeFileId, setActiveFileId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [history, setHistory] = useState<ChatHistory[]>([
    { id: "1", title: "Project Requirements.pdf", date: "Today" },
    { id: "2", title: "Quarterly Report Q4.pdf", date: "Yesterday" },
    { id: "3", title: "Research Paper - AI.pdf", date: "Feb 20, 2024" },
    { id: "4", title: "User Manual v2.pdf", date: "Feb 15, 2024" },
  ]);
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<"idle" | "uploading" | "success" | "error">("idle");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];

      if (selectedFile.type !== "application/pdf") {
        alert("Only PDF files are allowed");
        return;
      }

      setFile(selectedFile);
      setUploadStatus("idle");
    }
  };

  const handleSubmit = async () => {
    if (!file) {
      alert("Please select a file first");
      return;
    }

    setIsUploading(true);
    setUploadStatus("uploading");
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("http://localhost:3000/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Upload failed");
      const data = await response.json();
      console.log(data);

      const newChat: ChatHistory = {
        id: data.fileId,
        title: file.name,
        date: "Just now",
      };

      setHistory((prev) => [newChat, ...prev]);
      setActiveFileId(data.fileId);
      setUploadStatus("success");
      setFile(null);
      
      // Reset status after a delay
      setTimeout(() => setUploadStatus("idle"), 3000);

      // Add initial greeting from AI
      setMessages([
        {
          id: Date.now().toString(),
          role: "bot",
          content: `Hello! I've analyzed "${file.name}". How can I help you today?`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }
      ]);
    } catch (error) {
      console.error("Upload failed:", error);
      setUploadStatus("error");
    } finally {
      setIsUploading(false);
    }
  };

  const handleNewChat = () => {
    setFile(null);
    setUploadStatus("idle");
    setActiveFileId(null);
    setMessages([]);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSelectHistory = (id: string) => {
    setActiveFileId(id);
    const selectedChat = history.find(c => c.id === id);
    if (selectedChat) {
      setMessages([
        {
          id: Date.now().toString(),
          role: "bot",
          content: `Hello! I'm ready to help you with "${selectedChat.title}". How can I help you today?`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }
      ]);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !activeFileId) {
      if (!activeFileId) alert("Please select or upload a PDF first");
      return;
    }

    const currentMessage = message;
    setMessage(""); // Clear input

    // Add user message to UI
    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: currentMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages(prev => [...prev, userMsg]);

    try {
      const response = await fetch("http://localhost:3000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ 
          question: currentMessage, 
          fileId: activeFileId 
        }),
      });

      if (!response.ok) throw new Error("Failed to send message");
      const data = await response.json();
      
      // Add bot response to UI
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "bot",
        content: data.answer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error("Error sending message:", error);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "bot",
        content: "Sorry, I encountered an error while processing your request.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, errorMsg]);
    }
  };

  return (
    <div className="flex h-screen bg-white text-slate-900 overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {!isSidebarOpen && (
        <button
          onClick={toggleSidebar}
          className="fixed top-4 left-4 z-50 p-2 bg-white border border-slate-200 rounded-md shadow-sm"
        >
          <Menu className="h-5 w-5" />
        </button>
      )}

      {/* Sidebar */}
      <div
        className={`
        fixed inset-y-0 left-0 z-40 w-72 bg-slate-50 border-r border-slate-200 transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="p-4 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
                <FileText className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold tracking-tight">ChatPDF</span>
            </Link>
            <button
              onClick={toggleSidebar}
              className="p-1 hover:bg-slate-200 rounded-md"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* New Chat & Upload Buttons */}
          <div className="px-4 py-2 space-y-2">
            <button 
              onClick={handleNewChat}
              className="w-full flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-xl transition-all shadow-sm"
            >
              <Plus className="h-5 w-5" />
              New Chat
            </button>
            
            <div className="space-y-2">
              {!file ? (
                <div className="relative group">
                  <input
                    type="file"
                    ref={fileInputRef}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    onChange={handleFileChange}
                    id="file-upload"
                    accept=".pdf"
                  />
                  <button className="w-full flex items-center gap-2 bg-white border border-slate-200 hover:border-blue-400 hover:bg-blue-50 text-slate-700 font-semibold py-2.5 px-4 rounded-xl transition-all">
                    <Upload className="h-5 w-5 text-blue-600" />
                    Select PDF
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 p-2 bg-blue-50 border border-blue-100 rounded-xl text-sm text-blue-700">
                    <FileText className="h-4 w-4 shrink-0" />
                    <span className="truncate flex-1 font-medium">{file.name}</span>
                    <button 
                      onClick={() => setFile(null)}
                      className="p-1 hover:bg-blue-100 rounded-md"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <button
                    onClick={handleSubmit}
                    disabled={isUploading}
                    className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-2.5 px-4 rounded-xl transition-all shadow-sm"
                  >
                    {isUploading ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : uploadStatus === "success" ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : (
                      <Upload className="h-5 w-5" />
                    )}
                    {isUploading ? "Uploading..." : uploadStatus === "success" ? "Uploaded!" : "Upload & Analyze"}
                  </button>
                </div>
              )}
              
              {uploadStatus === "error" && (
                <p className="text-xs text-red-500 text-center font-medium">Upload failed. Please try again.</p>
              )}
            </div>
          </div>

          {/* History List */}
          <div className="flex-1 overflow-y-auto mt-4 px-2">
            <div className="px-3 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Recent Chats
            </div>
            <div className="space-y-1">
              {history.map((chat) => (
                <button
                  key={chat.id}
                  onClick={() => handleSelectHistory(chat.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm rounded-xl transition-colors group ${
                    activeFileId === chat.id 
                      ? "bg-blue-50 text-blue-700 font-medium" 
                      : "text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  <MessageSquare className={`h-4 w-4 ${
                    activeFileId === chat.id ? "text-blue-500" : "text-slate-400 group-hover:text-blue-500"
                  }`} />
                  <span className="truncate flex-1 text-left">
                    {chat.title}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* User Profile / Bottom Actions */}
          <div className="p-4 border-t border-slate-200 bg-slate-50">
            <div className="flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-slate-200 cursor-pointer transition-colors">
              <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                <User className="h-5 w-5" />
              </div>
              <div className="flex-1 overflow-hidden">
                <div className="text-sm font-semibold truncate">Guest User</div>
                <div className="text-xs text-slate-500 truncate">Free Plan</div>
              </div>
              <LogOut className="h-4 w-4 text-slate-400 hover:text-red-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Panel */}
      <div className={`flex-1 flex flex-col h-full bg-white relative transition-all duration-300 ${isSidebarOpen ? 'lg:ml-72' : 'lg:ml-0'}`}>
        {/* Chat Header */}
        <header className={`h-16 border-b border-slate-200 flex items-center justify-between px-6 bg-white/80 backdrop-blur-sm z-10 transition-all duration-300 ${!isSidebarOpen ? 'pl-16' : ''}`}>
          <div className="flex items-center gap-3">
            <h2 className="font-semibold text-slate-800">
              {history.find(c => c.id === activeFileId)?.title || "Select a document"}
            </h2>
            {activeFileId && (
              <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold uppercase tracking-wider">
                Active
              </span>
            )}
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500">
              <div className="h-2 w-2 rounded-full bg-green-500"></div>
              AI Assistant Online
            </div>
          </div>
        </header>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          <div className="max-w-3xl mx-auto space-y-6">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center space-y-4 pt-20">
                <div className="h-16 w-16 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
                  <FileText className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-800">No messages yet</h3>
                  <p className="text-sm text-slate-500 max-w-xs mx-auto">
                    Upload a PDF and ask questions to start the conversation.
                  </p>
                </div>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-4 ${
                    msg.role === "user" ? "flex-row-reverse" : ""
                  }`}
                >
                  <div
                    className={`h-8 w-8 rounded-lg shrink-0 flex items-center justify-center text-white ${
                      msg.role === "user" ? "bg-slate-900" : "bg-blue-600"
                    }`}
                  >
                    {msg.role === "user" ? (
                      <User className="h-5 w-5" />
                    ) : (
                      <Bot className="h-5 w-5" />
                    )}
                  </div>
                  <div className={`flex-1 ${msg.role === "user" ? "flex flex-col items-end" : ""}`}>
                    <div
                      className={`rounded-2xl p-4 shadow-sm border ${
                        msg.role === "user"
                          ? "bg-blue-600 text-white rounded-tr-none border-blue-500 shadow-md max-w-[90%]"
                          : "bg-slate-100 text-slate-800 rounded-tl-none border-slate-200/50"
                      }`}
                    >
                      {msg.content}
                    </div>
                    <div
                      className={`mt-2 text-[10px] text-slate-400 font-medium ${
                        msg.role === "user" ? "mr-1" : "ml-1"
                      }`}
                    >
                      {msg.role === "user" ? "You" : "AI Assistant"} • {msg.timestamp}
                    </div>
                  </div>
                </div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 md:p-6 bg-linear-to-t from-white via-white to-transparent">
          <div className="max-w-3xl mx-auto">
            <form
              onSubmit={handleSendMessage}
              className="relative flex items-center bg-white border border-slate-300 rounded-2xl shadow-lg focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100 transition-all p-1"
            >
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask anything about your document..."
                className="flex-1 bg-transparent border-none focus:ring-0 px-4 py-3 text-slate-800 placeholder-slate-400"
              />
              <button
                type="submit"
                disabled={!message.trim()}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white p-2.5 rounded-xl transition-all shadow-md active:scale-95"
              >
                <Send className="h-5 w-5" />
              </button>
            </form>
            <div className="mt-3 text-center">
              <p className="text-[10px] text-slate-400 font-medium">
                ChatPDF can make mistakes. Check important info.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
