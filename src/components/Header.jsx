import React from "react";

const Header = ({ toggled, setToggled }) => {
  return (
    <header className="w-full flex justify-between items-center px-6 py-3 rounded-3xl shadow-lg 
      backdrop-blur-md border border-white/10 max-w-5xl mx-auto mt-4">
      
      <div className="flex items-center space-x-3">
        <img
          src="/logo.png"
          alt="Logo"
          className="w-9 h-9 rounded-full border border-gray-700 bg-black/40"
        />
        <h1 className="text-lg font-bold text-white">ChatBot</h1>
      </div>

      <div className="flex items-center space-x-3">
        <span className="text-sm font-medium text-white">Mode</span>


<button
  onClick={() => setToggled(!toggled)}
  className={`relative flex items-center w-28 h-10 rounded-full transition-colors duration-300 
    ${toggled ? "bg-purple-600" : "bg-gray-800"}`}
>
  <div
    className={`absolute left-2 top-1 w-8 h-8 rounded-full bg-white shadow-md transform transition-transform duration-300 z-0
    ${toggled ? "translate-x-[64px]" : "translate-x-0"}`}
  ></div>

 <span
  className={`absolute right-6 top-1/2 -translate-y-1/2 text-sm font-semibold text-white z-10 transition-opacity duration-300 ${
    toggled ? "opacity-0" : "opacity-100"
  }`}
>
  Chat
</span>

<span
  className={`absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-white z-10 transition-opacity duration-300 ${
    toggled ? "opacity-100" : "opacity-0"
  }`}
>
  Stream
</span>

</button>



      </div>
    </header>
  );
};

export default Header;
