import React from "react";
import portrait from "../assets/portrait.png";
import Navbar from "../components/Navbar";

const HomePage = () => {
  return (
    <div className="relative min-h-screen border-2 border-red-500 overflow-hidden">
      {" "}
      {/* Container for the entire page with relative positioning and overflow hidden to contain the background blurs */}
      <Navbar /> {/* Include the Navbar at the top of the page */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#05040a] via-[#212121] to-[#05040a]">
        {" "}
        {/* Full-screen gradient background */}
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-slate-900-600/25 blur-[120px]" />{" "}
        {/* Top-left purple blur */}
        <div className="absolute -bottom-24 -right-24 border-2 border-red-500h-80 w-80 rounded-full bg-slate-600/25 blur-[120px]" />{" "}
        {/* Bottom-right blue blur */}
        <div className="realtive z-10 mx-auto min-h-screen  mt-24  border-2 border-red-500 px-6 py-16 max-w-7xl  item-center ">
          {" "}
          {/* Main content container with relative positioning and z-index to be above the background blurs */}
          <div className="grid w-full grid-cols-1 items-center gap-12 md:grid-cols-2  ">
            <div className="text-center md:text-left m p-2 border-2 border-red-500 ">
              {/* Controls University of Oklahoma Graduating 2026 */}
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/80">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                University of Oklahoma Graduating 2026
              </div>

              <h2 className="font-heading mt-4 text-2xl font-thin tracking-tight text-white md:text-5xl">
                I'm{" "}
                <h1 className="inline font-serif text-5xl pl-2 font-semibold text-emerald-400">
                  Shone Renjan
                </h1>
              </h2>
              <p className="mt-4 text-lg text-white/80">
                , a passionate software developer specializing in full-stack
                development and cybersecurity. I thrive on creating innovative
                solutions and exploring the latest technologies to build
                impactful projects.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
