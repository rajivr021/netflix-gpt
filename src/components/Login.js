import React from "react";
import Header from "./Header";

const Login = () => {
  return (
    <div className="relative w-full h-screen">
      <img
        className="absolute inset-0 w-full h-full object-cover z-0"
        src="https://assets.nflxext.com/ffe/siteui/vlv3/8d617e19-3c3c-4c28-8998-c9b14dbc7200/web/IN-en-20250901-TRIFECTA-perspective_48d84d4e-9558-46b8-a0f3-8b2dc8478431_large.jpg"
        alt="bodyBg"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/30 z-10"></div>

      <div className="relative z-20">
        <Header />
      </div>
    </div>
  );
};

export default Login;
