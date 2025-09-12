import React, { useEffect, useState } from "react";

export default function Loader() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    // If loading takes longer than 3s, show backend cold start message
    const timer = setTimeout(() => {
      setMessage("⚡ Starting server... this may take 10–15 seconds on the first load.");
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col justify-center items-center py-10">
      <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      <p className="mt-4 text-gray-600 text-center text-sm">{message}</p>
    </div>
  );
}
