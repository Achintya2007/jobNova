import React from "react";
import { useNavigate } from "react-router-dom";
import heroVideo from "../assets/herovideo/video.mp4";

function Video() {
  const navigate = useNavigate();

  return (
    <section className="relative h-screen">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-6">
        <h1 className="text-4xl md:text-6xl font-bold">Find Your Dream Job</h1>
        <p className="mt-5 text-lg md:text-xl text-gray-200">
          Discover thousands of opportunities with JobNova
        </p>
        <button
          onClick={() => navigate("/jobs")}
          className="mt-8 bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg text-lg font-medium transition cursor-pointer"
        >
          Get Started
        </button>
      </div>
    </section>
  );
}

export default Video;
