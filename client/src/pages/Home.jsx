import React from "react";
import Navbar from "../components/Navbar";
import Video from "../components/Video";
import SearchBar from "../components/SearchBar";
import Categories from "../components/Categories";
import TopCompanies from "../components/TopCompanies";
import LatestJobs from "../components/LatestJobs";
import ResumeReview from "../components/ResumeReview";
import StatsSection from "../components/StatsSection";

function Home() {
  return (
    <>
      <Navbar />
      <Video />
      <SearchBar/>
      <Categories />
      <TopCompanies/>
      <LatestJobs/>
      <ResumeReview/>
      <StatsSection/>
    </>
  );
}

export default Home;