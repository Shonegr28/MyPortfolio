import React, { useState } from "react";
import logo from "../assets/logo.svg";

const Navbar = () => {
  const [active, setActive] = useState("Home");

  const links = ["Home", "About", "Project", "More"];

  return (
    <nav
      className="fixed top-0 left-0 w-full bg-slate-900/5 backdrop-blur-md text-white px-8 py-6 z-50
      "
    >
      <div className="flex items-center justify-between">

        {/* Left - Logo */}
        <div className="flex-1">
          <a href="/" className="flex justify-center items-center">
            <img src={logo} alt="Logo" className="w-12 h-12" />
          </a>
        </div>

        {/* Center - Glass Nav */}
        <div className="flex-1 flex justify-center">
          <div className="relative inline-flex items-center gap-3 bg-white/10 px-2 py-1 rounded-full border border-white/20 backdrop-blur-lgshadow-lg">
            {links.map((link) => (
              <button key={link} onClick={() => setActive(link)}
                className={`relative px-4 py-1 rounded-full transition duration-300
                  ${
                    active === link
                      ? "bg-white/20 shadow-inner"
                      : "hover:bg-white/10"
                  }
                `}
              >
                {link}
              </button>
            ))}
          </div>
        </div>

        {/* Right Spacer */}
        <div className="flex-1"></div>

      </div>
    </nav>
  );
};

export default Navbar;
