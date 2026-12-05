
import { useState } from "react";
import { Paperclip, Mic, Send } from "lucide-react";

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading?: boolean;
}

function ChatInput({ onSend }: ChatInputProps) {

  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (!message.trim()) return;

    onSend(message.trim());
    setMessage("");
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 pb-6">

      <div className="flex items-center gap-3 bg-[#111827] border border-gray-700 rounded-2xl px-4 py-3 focus-within:border-blue-500 transition">

        <button className="text-gray-500 hover:text-white">
          <Paperclip size={20}/>
        </button>

        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder="Message Chatbot AI..."
          className="flex-1 bg-transparent outline-none text-white placeholder-gray-500"
        />

        <button className="text-gray-500 hover:text-white">
          <Mic size={20}/>
        </button>

        <button
          onClick={handleSend}
          className="w-10 h-10 flex items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:opacity-90 transition"
        >
          <Send size={18}/>
        </button>

      </div>

      <p className="text-center text-xs text-gray-600 mt-3">
        Chatbot AI application can make mistakes. Verify important information.
      </p>

    </div>
  );
}

export default ChatInput;
