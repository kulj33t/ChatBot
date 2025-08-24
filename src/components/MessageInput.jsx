import React from "react";

const MessageInput = ({ inputRef, waiting, handleClick }) => {
  return (
    <div
      className="flex items-center w-full max-w-3xl mx-auto mt-4 px-3 py-2 rounded-2xl 
      bg-white/10 backdrop-blur-md border border-white/20 shadow-lg"
    >
      <input
        className="flex-grow bg-transparent text-white placeholder-white/70 
        focus:outline-none px-3 py-2 text-sm"
        type="text"
        name="chat"
        placeholder="Enter a message..."
        ref={inputRef}
        disabled={waiting}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleClick();
        }}
      />

      <button
        className="ml-3 px-5 py-2 rounded-xl font-semibold 
        bg-purple-600/80 hover:bg-purple-700 transition 
        text-white disabled:opacity-50"
        onClick={handleClick}
        disabled={waiting}
        aria-label="Send message"
      >
        Send
      </button>
    </div>
  );
};

export default MessageInput;
