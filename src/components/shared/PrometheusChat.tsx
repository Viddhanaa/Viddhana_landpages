"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  Send,
  X,
  Bot,
  User,
  Sparkles,
  ChevronRight,
  Minimize2,
  Maximize2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { ChatMessage } from "@/lib/types/ai";

interface PrometheusChatProps {
  isOpen?: boolean;
  onToggle?: () => void;
  floating?: boolean;
}

const examplePrompts = [
  "How is my portfolio doing?",
  "What's my risk level?",
  "Show me market insights",
  "Explain my recent trades",
];

const quickActions = [
  { label: "Portfolio", action: "Show my portfolio summary" },
  { label: "Risk", action: "What's my risk profile?" },
  { label: "Market", action: "Current market outlook" },
  { label: "Tips", action: "Give me an investment tip" },
];

export function PrometheusChat({
  isOpen: controlledIsOpen,
  onToggle,
  floating = true,
}: PrometheusChatProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hello! I'm Prometheus, your AI investment assistant. How can I help you today?",
      timestamp: new Date(),
      metadata: {
        suggestions: examplePrompts,
      },
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const isOpen = controlledIsOpen !== undefined ? controlledIsOpen : internalIsOpen;
  const toggleOpen = onToggle || (() => setInternalIsOpen((prev) => !prev));

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;

    // Add user message
    const userMessage: ChatMessage = {
      id: `msg_${Date.now()}`,
      role: "user",
      content: content.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    try {
      // Call Prometheus API
      const response = await fetch("/api/prometheus", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "chat", message: content }),
      });

      const data = await response.json();

      if (data.success) {
        setMessages((prev) => [...prev, data.data]);
      } else {
        throw new Error(data.error);
      }
    } catch (error) {
      // Fallback response
      const fallbackMessage: ChatMessage = {
        id: `msg_${Date.now()}_fallback`,
        role: "assistant",
        content:
          "I apologize, but I'm having trouble connecting right now. Please try again in a moment.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, fallbackMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(inputValue);
    }
  };

  const handleQuickAction = (action: string) => {
    handleSendMessage(action);
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  const chatContent = (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-800 bg-gradient-to-r from-[#2196F3]/10 to-[#00C853]/10">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2196F3] to-[#00C853] flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-[#00C853] rounded-full border-2 border-neutral-900" />
          </div>
          <div>
            <h3 className="font-semibold text-white">Prometheus AI</h3>
            <p className="text-xs text-neutral-400">Always active</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {floating && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMinimized(!isMinimized)}
              className="text-neutral-400 hover:text-white p-2"
            >
              {isMinimized ? (
                <Maximize2 className="w-4 h-4" />
              ) : (
                <Minimize2 className="w-4 h-4" />
              )}
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleOpen}
            className="text-neutral-400 hover:text-white p-2"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Quick Actions */}
          <div className="flex gap-2 px-4 py-3 border-b border-neutral-800 overflow-x-auto">
            {quickActions.map((action) => (
              <button
                key={action.label}
                onClick={() => handleQuickAction(action.action)}
                className="flex-shrink-0 px-3 py-1.5 text-xs rounded-full bg-neutral-800 text-neutral-300 hover:bg-neutral-700 hover:text-white transition-colors"
              >
                {action.label}
              </button>
            ))}
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${
                  message.role === "user" ? "flex-row-reverse" : ""
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.role === "user"
                      ? "bg-[#FFD600]"
                      : "bg-gradient-to-br from-[#2196F3] to-[#00C853]"
                  }`}
                >
                  {message.role === "user" ? (
                    <User className="w-4 h-4 text-neutral-900" />
                  ) : (
                    <Bot className="w-4 h-4 text-white" />
                  )}
                </div>
                <div
                  className={`max-w-[75%] ${
                    message.role === "user" ? "text-right" : ""
                  }`}
                >
                  <div
                    className={`p-3 rounded-2xl ${
                      message.role === "user"
                        ? "bg-[#2196F3] text-white rounded-br-sm"
                        : "bg-neutral-800 text-neutral-200 rounded-bl-sm"
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  </div>
                  <span className="text-[10px] text-neutral-500 mt-1 inline-block">
                    {new Date(message.timestamp).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>

                  {/* Suggestions */}
                  {message.metadata?.suggestions &&
                    message.metadata.suggestions.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {message.metadata.suggestions.map((suggestion) => (
                          <button
                            key={suggestion}
                            onClick={() => handleSuggestionClick(suggestion)}
                            className="flex items-center gap-1 px-2 py-1 text-xs rounded-lg bg-neutral-800/50 text-[#2196F3] hover:bg-neutral-700 transition-colors"
                          >
                            <ChevronRight className="w-3 h-3" />
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}
                </div>
              </motion.div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-3"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#2196F3] to-[#00C853] flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-neutral-800 p-3 rounded-2xl rounded-bl-sm">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-neutral-500 rounded-full animate-bounce" />
                    <span
                      className="w-2 h-2 bg-neutral-500 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    />
                    <span
                      className="w-2 h-2 bg-neutral-500 rounded-full animate-bounce"
                      style={{ animationDelay: "0.4s" }}
                    />
                  </div>
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-neutral-800">
            <div className="flex gap-2">
              <Input
                ref={inputRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask Prometheus anything..."
                className="flex-1 bg-neutral-800 border-neutral-700 text-white placeholder:text-neutral-500"
              />
              <Button
                onClick={() => handleSendMessage(inputValue)}
                disabled={!inputValue.trim() || isTyping}
                className="bg-[#2196F3] hover:bg-[#1976D2]"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-[10px] text-neutral-500 mt-2 text-center">
              Prometheus AI provides guidance, not financial advice
            </p>
          </div>
        </>
      )}
    </div>
  );

  if (!floating) {
    return (
      <Card variant="elevated" className="bg-neutral-900 border-neutral-800 h-[600px]">
        {chatContent}
      </Card>
    );
  }

  return (
    <>
      {/* Floating Toggle Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={toggleOpen}
            className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-br from-[#2196F3] to-[#00C853] text-white shadow-lg shadow-[#2196F3]/25 flex items-center justify-center hover:shadow-xl transition-shadow z-50"
          >
            <MessageCircle className="w-6 h-6" />
            <Sparkles className="w-3 h-3 absolute top-3 right-3 text-[#FFD600]" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 w-96 h-[500px] rounded-2xl bg-neutral-900 border border-neutral-800 shadow-2xl overflow-hidden z-50"
          >
            {chatContent}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default PrometheusChat;
