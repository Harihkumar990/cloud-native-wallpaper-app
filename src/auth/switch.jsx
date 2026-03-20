import React from "react";

const BackgroundLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] relative overflow-hidden text-white">
      {/* glowing gradient */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-tr from-green-400/30 to-transparent rounded-full blur-3xl"></div>

      {/* content */}
      <div className="relative z-10 w-full flex justify-center">{children}</div>
    </div>
  );
};

export default BackgroundLayout;
