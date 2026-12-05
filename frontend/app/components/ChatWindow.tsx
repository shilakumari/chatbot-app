
import { Sparkles,User, Copy } from "lucide-react";

export interface Message {
  role: "user" | "assistant";
  content: string;
}

interface ChatWindowProps {
  messages: Message[];
}

function ChatWindow({ messages }: ChatWindowProps) {

  return (
    <div className="flex-1 overflow-y-auto px-6 py-8">

      <div className="max-w-3xl mx-auto space-y-8">

        {messages.map((message, index) => (

          <div
            key={index}
            className={`flex gap-4 ${
              message.role === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >

            {message.role === "assistant" && (
              <div className="w-9 h-9 shrink-0 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
                <Sparkles size={19} className="text-white"/>
              </div>
            )}

            <div className={`max-w-[80%] ${
              message.role === "user"
                ? "bg-blue-600 text-white rounded-2xl rounded-tr-sm"
                : "bg-[#111827] border border-gray-800 text-gray-200 rounded-2xl rounded-tl-sm"
            } px-5 py-4`}>

              <p className="text-sm leading-7 whitespace-pre-wrap">
                {message.content}
              </p>

              {message.role === "assistant" && (
                <button
                  onClick={() => navigator.clipboard.writeText(message.content)}
                  className="mt-3 text-gray-500 hover:text-white transition"
                  title="Copy response"
                >
                  <Copy size={15}/>
                </button>
              )}

            </div>

            {message.role === "user" && (
              <div className="w-9 h-9 shrink-0 rounded-full bg-gray-700 flex items-center justify-center">
                <User size={18} className="text-white"/>
              </div>
            )}

          </div>

        ))}

      </div>

    </div>
  );
}

export default ChatWindow;
