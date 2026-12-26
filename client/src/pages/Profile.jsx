import ProfileHeader from "../components/Profile/ProfileHeader";
import ProfileCompletion from "../components/Profile/ProfileCompletion";
import Education from "../components/Profile/Education";
import Skills from "../components/Profile/Skills";
import ResumeCard from "../components/Profile/ResumeCard";
import SavedJobs from "../components/Profile/SavedJobs";
import Experience from "../components/Profile/Experience";
import Projects from "../components/Profile/Projects";
import Certificates from "../components/Profile/Certificates";
import SocialLinks from "../components/Profile/SocialLinks";
import AICareerScore from "../components/Profile/AICareerScore";
import DashboardStats from "../components/Profile/DashboardStats";
import ProfilePhotoUpload from "../components/Profile/ProfilePhotoUpload";
import CoverBannerUpload from "../components/Profile/CoverBannerUpload";

function Profile() {
  return (
    <div className="pt-28 bg-gray-100 min-h-screen pb-14">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        <ProfileHeader />
        <DashboardStats />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-6">
            <Education />
            <Skills />
            <Experience />
            <Projects />
            <Certificates />
            <SocialLinks />
          </div>

          <div className="lg:col-span-4 space-y-6">
            <ProfilePhotoUpload />
            <CoverBannerUpload />
            <ProfileCompletion />
            <ResumeCard />
            <SavedJobs />
            <AICareerScore />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
