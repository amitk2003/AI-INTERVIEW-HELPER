import React from "react";

export default function Header() {
  return (
    <header className="bg-gray-900 text-white shadow-lg">
      {/* Navbar */}
       {/* Heading Section */}
      <div className="text-center py-16 bg-gray-800">
        <h1 className="text-4xl md:text-5xl font-bold flex flex-col align-items:center text-yellow-400 drop-shadow-lg">
          Welcome to <span className="text-blue-400">AI_INTERVIEW CHATBOT</span>
        </h1>
        <p className="mt-4 text-lg text-gray-300">
          Smart. Fast. AI-powered interview experience.
        </p>
      </div>
     

     
    </header>
  );
}
