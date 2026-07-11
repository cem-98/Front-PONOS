import React from "react";
import { Send, Paperclip } from "lucide-react";

const ChatInput = () => {
  return (
    <div className="fixed bottom-0 left-72 right-0  px-4 py-5  bg-brand-surface border-t border-slate-200 flex items-center gap-3">
      <button className="text-brand-text-secondary hover:text-brand-accent transition-colors">
        <Paperclip size={20} />
      </button>

      <input
        type="text"
        placeholder="Escribí un mensaje..."
        className="flex-1 bg-brand-bg-light border border-slate-200 rounded-full px-4 py-2 text-sm text-brand-text-primary placeholder-brand-text-secondary outline-none focus:ring-2 focus:ring-brand-accent transition-all"
      />

      <button className="bg-brand-accent hover:bg-brand-accent-hover text-white p-2 rounded-full transition-colors">
        <Send size={16} />
      </button>
    </div>
  );
};

export default ChatInput;
