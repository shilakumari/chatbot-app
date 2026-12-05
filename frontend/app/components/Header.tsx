
"use client";

import { Share2, Sparkles, ChevronDown } from "lucide-react";

interface HeaderProps {
  email: string;
  onLogout: () => void;
}

function Header({ email, onLogout }: HeaderProps) {
  const handleShare = async () => {
    const shareData = {
      title: "Chatbot AI",
      text: "Check out Chatbot AI!",
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareData.url);
        alert("Link copied to clipboard!");
      }
    } catch (error) {
      if (error instanceof Error && error.name !== "AbortError") {
        console.error("Unable to share:", error);
      }
    }
  };

  return (
    <header className="h-16 shrink-0 bg-[#0B0F19] border-b border-gray-800/70 flex items-center justify-between px-4 sm:px-6">

      {/* Left */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
          <Sparkles size={19} className="text-white" />
        </div>

        <div>
          <h1 className="text-white font-semibold">
            Chatbot AI
          </h1>
          <p className="text-xs text-gray-500">
            Your intelligent assistant
          </p>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3 sm:gap-4">

        <button
          type="button"
          onClick={handleShare}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition"
          aria-label="Share Chatbot AI"
        >
          <Share2 size={17} />
          <span className="hidden sm:inline text-sm">Share</span>
        </button>

        <button type="button"
          onClick={onLogout}
          className="bg-gray-800 hover:bg-gray-700 text-white px-3 sm:px-4 py-2 rounded-lg text-sm transition"
        >
          Logout
        </button>

        <div className="relative group">
          <button type="button"
            aria-label="User profile"
            aria-haspopup="true"
            className="flex items-center gap-2"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-semibold">
              {email.charAt(0).toUpperCase()}
            </div>
            <ChevronDown size={15} className="text-gray-400 hidden sm:block" />
          </button>

          <div role="status"
            className="invisible absolute right-0 top-full z-10 mt-2 w-64 rounded-xl border border-gray-700 bg-[#111827] p-4 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
          >
            <p className="text-xs text-gray-400">Signed in as</p>
            <p className="mt-1 break-all text-sm text-white">{email}</p>
          </div>
        </div>

      </div>
    </header>
  );
}

export default Header;
