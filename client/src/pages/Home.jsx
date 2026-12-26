import React from "react";
import Video from "../components/Video";
import SearchBar from "../components/SearchBar";
import Categories from "../components/Categories";
import TopCompanies from "../components/TopCompanies";
import LatestJobs from "../components/LatestJobs";
import ResumeReview from "../components/ResumeReview";
import StatsSection from "../components/StatsSection";
import AIChat from "../components/AIChat";

function Home() {
  return (
    <>
      <Video />
      <SearchBar />
      <Categories />
      <TopCompanies />
      <LatestJobs />
      <div className="max-w-7xl mx-auto px-6">
        <ResumeReview />
        <StatsSection />
      </div>
      <AIChat />
    </>
  );
}

export default Home;
