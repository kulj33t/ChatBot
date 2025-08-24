import React, { useState, useRef } from 'react';
import axios from 'axios';
import { flushSync } from 'react-dom';
import './App.css';

import ConversationDisplayArea from './components/ConversationDisplayArea.jsx';
import Header from './components/Header.jsx';
import MessageInput from './components/MessageInput.jsx';

function App() {
  const inputRef = useRef();
  const host = "https://chatbot-backend-th9e.onrender.com";
  const url = host + "/chat";
  const streamUrl = host + "/stream";

  const [data, setData] = useState([]);
  const [answer, setAnswer] = useState("");
  const [streamdiv, showStreamdiv] = useState(false);
  const [toggled, setToggled] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const is_stream = toggled;

  function executeScroll() {
    const element = document.getElementById('checkpoint');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  }

  function validationCheck(str) {
    return str === null || str.match(/^\s*$/) !== null;
  }

  const handleClick = () => {
    if (validationCheck(inputRef.current.value)) {
      console.log("Empty or invalid entry");
    } else {
      if (!is_stream) {
        handleNonStreamingChat();
      } else {
        handleStreamingChat();
      }
    }
  };

  const handleNonStreamingChat = async () => {
    const chatData = { chat: inputRef.current.value, history: data };
    const ndata = [...data, { role: "user", parts: [{ text: inputRef.current.value }] }];

    flushSync(() => {
      setData(ndata);
      inputRef.current.value = "";
      inputRef.current.placeholder = "Waiting for model's response";
      setWaiting(true);
    });
    executeScroll();

    try {
      const response = await axios.post(url, chatData, {
        headers: {
          'Content-Type': 'application/json;charset=UTF-8',
          "Access-Control-Allow-Origin": "*",
        }
      });

      const modelResponse = response.data.text;
      const updatedData = [...ndata, { role: "model", parts: [{ text: modelResponse }] }];

      flushSync(() => {
        setData(updatedData);
        inputRef.current.placeholder = "Ask AI anything...";
        setWaiting(false);
      });
      executeScroll();
    } catch {
      const errorData = [...ndata, { role: "model", parts: [{ text: "Error occurred" }] }];
      flushSync(() => {
        setData(errorData);
        inputRef.current.placeholder = "Ask AI anything...";
        setWaiting(false);
      });
      executeScroll();
    }
  };

  const handleStreamingChat = async () => {
    const chatData = { chat: inputRef.current.value, history: data };
    const ndata = [...data, { role: "user", parts: [{ text: inputRef.current.value }] }];

    flushSync(() => {
      setData(ndata);
      inputRef.current.value = "";
      inputRef.current.placeholder = "Waiting for model's response";
      setWaiting(true);
    });
    executeScroll();

    try {
      setAnswer("");
      const response = await fetch(streamUrl, {
        method: "POST",
        headers: {
          Accept: "application/json, text/plain, */*",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(chatData),
      });

      if (!response.ok || !response.body) throw response.statusText;

      const reader = response.body.getReader();
      const txtdecoder = new TextDecoder();
      let modelResponse = "";
      showStreamdiv(true);

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        const decodedTxt = txtdecoder.decode(value, { stream: true });
        setAnswer((answer) => answer + decodedTxt);
        modelResponse += decodedTxt;
        executeScroll();
      }

      const updatedData = [...ndata, { role: "model", parts: [{ text: modelResponse }] }];

      flushSync(() => {
        setData(updatedData);
        inputRef.current.placeholder = "Ask AI anything...";
        setWaiting(false);
      });
      showStreamdiv(false);
      setAnswer("");
      executeScroll();
    } catch {
      const errorData = [...ndata, { role: "model", parts: [{ text: "Error occurred" }] }];
      flushSync(() => {
        setData(errorData);
        inputRef.current.placeholder = "Ask AI anything...";
        setWaiting(false);
      });
      showStreamdiv(false);
      setAnswer("");
      executeScroll();
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#0f0f0f] text-white flex flex-col items-center">
      {/* Header */}
      <div className="w-full max-w-4xl px-4 py-3 flex justify-between items-center border-b border-gray-800">
        <Header toggled={toggled} setToggled={setToggled} />
      </div>

      {/* Chat Area */}
      <div className="max-h-[80vh] overflow-y-auto w-full max-w-4xl flex flex-col flex-1 px-4 py-6 gap-4">
        <ConversationDisplayArea data={data} streamdiv={streamdiv} answer={answer} />
      </div>

      {/* Input Bar */}
      <div className="w-full max-w-4xl px-4 py-4 border-t border-gray-800">
        <MessageInput inputRef={inputRef} waiting={waiting} handleClick={handleClick} />
      </div>
    </div>
  );
}

export default App;
