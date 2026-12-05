"use client";

import { Sparkles, Code, Lightbulb, PenLine, Rocket } from "lucide-react";

interface WelcomeScreenProps {
  onSelectPrompt: (prompt: string) => void;
}

function WelcomeScreen({ onSelectPrompt }: WelcomeScreenProps) {
  const suggestions = [
    {
      icon: <Code size={20} />,
      title: "Write Code",
      description: "Generate clean and efficient code.",
      prompt: "Help me write clean and efficient code.",
    },
    {
      icon: <Lightbulb size={20} />,
      title: "Learn Something",
      description: "Understand complex topics easily.",
      prompt: "Teach me an interesting topic step by step.",
    },
    {
      icon: <PenLine size={20} />,
      title: "Write Content",
      description: "Create emails, blogs and articles.",
      prompt: "Help me write a professional piece of content.",
    },
    {
      icon: <Rocket size={20} />,
      title: "Build Projects",
      description: "Turn your ideas into real projects.",
      prompt: "Help me plan and build an AI project step by step.",
    },
  ];

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center mb-6 shadow-lg shadow-blue-500/20">
        <Sparkles size={30} className="text-white" />
      </div>

      <h1 className="text-4xl font-bold text-white mb-3">
        What can I help you with?
      </h1>

      <p className="text-gray-400 max-w-lg mb-10">
        Your personal AI assistant is ready.
        Ask questions, explore ideas, write code,
        and create something amazing.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl w-full">
        {suggestions.map((item) => (
          <button
            key={item.title}
            type="button"
            onClick={() => onSelectPrompt(item.prompt)}
            className="text-left p-5 bg-[#111827] border border-gray-800 rounded-xl hover:border-blue-500/50 hover:bg-gray-800/80 transition group"
          >
            <div className="text-blue-400 mb-3 group-hover:text-violet-400 transition">
              {item.icon}
            </div>

            <h3 className="text-white font-medium mb-1">
              {item.title}
            </h3>

            <p className="text-sm text-gray-500">
              {item.description}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}

export default WelcomeScreen;