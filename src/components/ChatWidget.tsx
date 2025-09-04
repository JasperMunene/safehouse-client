import React, { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Heart, Shield } from "lucide-react";

const BOT_ENDPOINT = "https://safehouse-bot.onrender.com/api/chat";

interface Message {
  sender: string;
  text: string;
  timestamp: Date;
}

const ChatWidget: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      sender: "You",
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const messageText = input;
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch(BOT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: messageText }),
      });
      
      if (!res.ok) throw new Error('Network response was not ok');
      
      const data = await res.json();
      const botMessage: Message = {
        sender: "Assistant",
        text: data.response,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        sender: "Assistant",
        text: "I apologize for the inconvenience. Our system is temporarily unavailable. Please try again in a few moments or contact our support team for immediate assistance.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <>
      {/* Floating Action Button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-[#133550] to-[#1e4a66] hover:from-[#0f2a3d] hover:to-[#1a3f59] text-white rounded-full shadow-xl hover:shadow-2xl flex items-center justify-center transition-all duration-300 z-[9999] focus:outline-none focus:ring-4 focus:ring-slate-200 group"
          aria-label="Open SafeHouse Support Chat"
        >
          <MessageCircle size={24} className="group-hover:scale-110 transition-transform duration-200" />
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center">
            <Heart size={12} className="text-white animate-pulse" />
          </div>
        </button>
      )}

      {/* Chat Interface */}
      {open && (
        <div className="fixed inset-0 md:inset-auto md:bottom-6 md:right-6 md:w-[420px] md:h-[600px] w-full h-full bg-white shadow-2xl md:rounded-2xl flex flex-col overflow-hidden z-[9999] md:border border-gray-100 backdrop-blur-sm">
          {/* Header */}
          <div className="relative bg-gradient-to-r from-[#133550] to-[#1e4a66] text-white px-6 py-4 shadow-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <Heart size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg tracking-wide">SafeHouse Support</h3>
                  <div className="flex items-center gap-2 text-slate-200 text-sm">
                    <div className="w-2 h-2 bg-slate-300 rounded-full animate-pulse"></div>
                    <span>Online • Here for you</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white/30"
                aria-label="Close SafeHouse Support Chat"
              >
                <X size={20} />
              </button>
            </div>
            
            {/* Subtle gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#133550]/20 to-transparent pointer-events-none"></div>
          </div>

          {/* Welcome Message */}
          {messages.length === 0 && (
            <div className="p-6 bg-gradient-to-br from-slate-50 to-blue-50 border-b border-slate-200">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-slate-100 to-slate-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart size={24} className="text-[#133550]" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">
                  Welcome to SafeHouse
                </h4>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  You're in a safe space. I'm here to provide emotional support, resources, and guidance. 
                  Everything you share is confidential and secure.
                </p>
                <div className="space-y-2 text-sm text-gray-600">
                  <p className="flex items-center justify-center gap-2">
                    <Shield size={14} className="text-[#133550]" />
                    <span>Confidential & Secure</span>
                  </p>
                  <p className="flex items-center justify-center gap-2">
                    <Heart size={14} className="text-red-600" />
                    <span>Trauma-Informed Care</span>
                  </p>
                  <p className="flex items-center justify-center gap-2">
                    <MessageCircle size={14} className="text-[#133550]" />
                    <span>24/7 Available</span>
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto bg-gradient-to-br from-gray-50 to-white">
            <div className="space-y-4">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.sender === "You" ? "justify-end" : "justify-start"} animate-fade-in`}>
                  <div className={`max-w-[85%] rounded-2xl text-sm leading-relaxed shadow-sm transition-all duration-200 hover:shadow-md ${
                    msg.sender === "You" 
                      ? "bg-gradient-to-br from-[#133550] to-[#1e4a66] text-white px-4 py-3 rounded-br-md" 
                      : "bg-white text-gray-800 border border-gray-100 px-4 py-3 rounded-bl-md"
                  }`}>
                    {msg.sender !== "You" && (
                      <div className="flex items-center gap-2 mb-2 pb-2 border-b border-gray-100">
                        <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center">
                          <Heart size={12} className="text-[#133550]" />
                        </div>
                        <span className="text-xs font-semibold text-[#133550]">SafeHouse Support</span>
                      </div>
                    )}
                    <div className="whitespace-pre-wrap">{msg.text}</div>
                    <div className={`text-xs mt-2 opacity-70 ${msg.sender === "You" ? "text-slate-200" : "text-gray-500"}`}>
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Typing Indicator */}
              {isLoading && (
                <div className="flex justify-start animate-fade-in">
                  <div className="bg-white border border-gray-100 rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center">
                        <Heart size={12} className="text-[#133550]" />
                      </div>
                      <span className="text-xs font-semibold text-[#133550]">SafeHouse Support</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-[#133550] rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-[#133550] rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                        <div className="w-2 h-2 bg-[#133550] rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                      </div>
                      <span className="text-xs text-gray-500">Typing...</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-200 bg-white p-4 safe-area-inset-bottom">
            <div className="flex gap-3 items-end">
              <div className="flex-1">
                <textarea
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKeyPress}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#133550] focus:border-[#133550] resize-none transition-all duration-200 placeholder-gray-500 bg-gray-50 focus:bg-white"
                  placeholder="Share what's on your mind... I'm here to listen and support you."
                  disabled={isLoading}
                  maxLength={1000}
                  rows={1}
                  style={{ minHeight: '44px', maxHeight: '120px' }}
                />
                <div className="flex justify-between items-center mt-2 px-1">
                  <span className="text-xs text-gray-400">
                    {input.length}/1000 characters
                  </span>
                  <span className="text-xs text-gray-400">
                    Press Enter to send
                  </span>
                </div>
              </div>
              <button
                onClick={sendMessage}
                disabled={!input.trim() || isLoading}
                className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed text-white rounded-xl transition-all duration-200 flex items-center justify-center focus:outline-none focus:ring-4 focus:ring-purple-200 shadow-lg hover:shadow-xl disabled:shadow-sm group"
                aria-label="Send message to SafeHouse Support"
              >
                <Send size={18} className="group-hover:scale-110 transition-transform duration-200 group-disabled:scale-100" />
              </button>
            </div>
            
            {/* Footer */}
            <div className="mt-4 pt-3 border-t border-gray-100 text-center">
              <p className="text-xs text-gray-500">
                Powered by{' '}
                <a
                  href="https://safehouse-ethiopia.org/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-purple-600 hover:text-purple-700 font-medium transition-colors duration-200"
                >
                  SafeHouse AI
                </a>
                {' '}• Confidential & Secure
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Custom Styles */}
      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
        
        /* Custom scrollbar for webkit browsers */
        .overflow-y-auto::-webkit-scrollbar {
          width: 4px;
        }
        
        .overflow-y-auto::-webkit-scrollbar-track {
          background: transparent;
        }
        
        .overflow-y-auto::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 2px;
        }
        
        .overflow-y-auto::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </>
  );
};

export default ChatWidget;