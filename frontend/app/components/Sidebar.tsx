"use client";

import { useState } from "react";
import { Menu, Plus, MessageSquare, Settings, PanelLeftClose, Sparkles, } from "lucide-react";

interface SidebarProps {
  onNewChat: () => void;
}

function Sidebar({ onNewChat }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(true);

  const chats = [
    "First Conversation",
    "React Project Help",
    "JavaScript Questions",
    "Build an AI Assistant",
  ];

  return (
    <aside
      className={`h-full shrink-0 bg-[#111827] border-r border-gray-800/70 flex flex-col transition-all duration-300 ${
        isOpen ? "w-64" : "w-20"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-5">
        {isOpen && (
          <div className="flex items-center gap-2">
            <Sparkles className="text-blue-400" size={20} />
            <span className="text-white font-bold">Chatbot AI</span>
          </div>
        )}

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
          className="text-gray-400 hover:text-white transition"
        >
          {isOpen ? (
            <PanelLeftClose size={20} />
          ) : (
            <Menu size={20} />
          )}
        </button>
      </div>

      {/* New Chat */}
      <div className="px-3 mt-2">
        <button
          type="button"
          onClick={onNewChat}
          title={!isOpen ? "New Chat" : undefined}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:opacity-90 text-white transition"
        >
          <Plus size={19} />
          {isOpen && <span>New Chat</span>}
        </button>
      </div>

      {/* History */}
      <div className="flex-1 overflow-y-auto px-3 mt-8">
        {isOpen && (
          <>
            <p className="text-xs uppercase tracking-wider text-gray-500 px-3 mb-4">
              Recent Conversations
            </p>

            <div className="space-y-2">
              {chats.map((chat, index) => (
                <button
                  type="button"
                  key={index}
                  title={chat}
                  className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm text-left transition ${
                    index === 0
                      ? "bg-gray-800 text-white"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white"
                  }`}
                >
                  <MessageSquare size={17} />
                  <span className="truncate">{chat}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {!isOpen && (
          <div className="flex flex-col items-center gap-5">
            {chats.map((chat, index) => (
              <button
                type="button"
                key={index}
                title={chat}
                className="text-gray-400 hover:text-white transition"
              >
                <MessageSquare size={19} />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-gray-800 p-4">
        <button
          type="button"
          title={!isOpen ? "Settings" : undefined}
          className="flex items-center gap-3 text-gray-400 hover:text-white transition"
        >
          <Settings size={19} />
          {isOpen && <span>Settings</span>}
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
