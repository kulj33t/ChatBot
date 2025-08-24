import React from 'react';
import Markdown from 'react-markdown';
import userIcon from '/user.png';
import chatbotIcon from '/bot.png';

const ConversationDisplayArea = ({ data, streamdiv, answer }) => {
  return (
    <div className="flex-1 overflow-y-auto p-6">
      {data?.length <= 0 ? (
        <div className="text-center mt-20">
          <p className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent drop-shadow-md">
            Hi,
          </p>
          <p className="text-lg bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            How can I help you today?
          </p>
        </div>
      ) : (
        <div className="hidden"></div>
      )}

      {data.map((element, index) => (
        <div
          key={index}
          className={`flex items-start gap-3 my-3 ${
            element.role === 'user' ? 'justify-end' : 'justify-start'
          }`}
        >
          {element.role !== 'user' && (
            <img src={chatbotIcon} alt="Bot" className="w-10 h-10 rounded-full shadow-md" />
          )}

          <div
            className={`max-w-[75%] px-4 py-2 rounded-2xl shadow-lg text-sm leading-relaxed ${
              element.role === 'user'
                ? 'bg-purple-600 text-white rounded-br-none'
                : 'bg-white/5 text-white backdrop-blur-sm rounded-bl-none'
            }`}
          >
            <Markdown>{element.parts[0].text}</Markdown>
          </div>

          {element.role === 'user' && (
            <img src={userIcon} alt="User" className="w-10 h-10 rounded-full shadow-md" />
          )}
        </div>
      ))}

      {streamdiv && (
        <div className="flex items-start gap-3 my-3">
          <img src={chatbotIcon} alt="Bot" className="w-10 h-10 rounded-full shadow-md" />
          <div className="bg-white/20 text-white px-4 py-2 rounded-2xl rounded-bl-none shadow-lg text-sm leading-relaxed backdrop-blur-sm">
            {answer && <Markdown>{answer}</Markdown>}
          </div>
        </div>
      )}

      <span id="checkpoint"></span>
    </div>
  );
};

export default ConversationDisplayArea;
