"use client";

import { useState } from "react";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import WelcomeScreen from "./components/WelcomeScreen";
import ChatInput from "./components/ChatInput";
import ChatWindow, { type Message } from "./components/ChatWindow";
import LoginForm from "./components/LoginForm";
import { sendMessage } from "@/services/chatService";

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState("");
  
  const handleNewChat = () => {
    setMessages([]);
    setConversationId(null);
  };

  const handleLogout = () => {
    setAccessToken(null);
    setUserEmail("");
    setMessages([]);
    setConversationId(null);
  };

  const handleSend = async (message: string) => {
    if (!message.trim() || isLoading) return;

    // Display the user's message immediately
    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: message.trim(),
      },
    ]);

    setIsLoading(true);

    try {
      const result = await sendMessage(
        message.trim(),
        accessToken!,
        conversationId ?? undefined
      );
      setConversationId(result.conversationId);

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: result.reply,},
      ]);
    } catch(error){
      setMessages((prev) => [
        ...prev,
        { role: "assistant",
          content: error instanceof Error ? error.message : "The chat request failed.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!accessToken) {
    return (
      <LoginForm
        onLogin={(token, email) => {
          setAccessToken(token);
          setUserEmail(email);
        }}
      />
    );
  }

  return (
    <div className="h-screen bg-[#0B0F19] flex flex-col overflow-hidden">
      <Header email={userEmail} onLogout={handleLogout} />

      <div className="flex flex-1 min-h-0">
        <Sidebar onNewChat={handleNewChat} />

        <main className="flex-1 flex flex-col min-w-0 min-h-0 overflow-hidden">
          <div className="flex-1 min-h-0 flex flex-col overflow-y-auto custom-scrollbar">
            {messages.length === 0 ? (
              <WelcomeScreen onSelectPrompt={handleSend} />
            ) : (
              <ChatWindow messages={messages} />
            )}

            {isLoading && (
              <div className="max-w-3xl mx-auto px-6 py-4">
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                  Chatbot AI is thinking...
                </div>
              </div>
            )}
          </div>

          <ChatInput
            onSend={handleSend}
            isLoading={isLoading}
          />
        </main>
      </div>
    </div>
  );
}
