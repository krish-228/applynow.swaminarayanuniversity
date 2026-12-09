import React, { useState } from 'react';
import Loader from './components/Loader';
import Header from './components/Header';
import HeroSlider from './components/HeroSlider';
import ApplyDrawer from './components/ApplyDrawer';
import AccreditationSection from './components/AccreditationSection';
import AboutSection from './components/AboutSection';
import CounterSection from './components/CounterSection';
import FacultySection from './components/FacultySection';
import FacultyModal from './components/FacultyModal';
import RecruitersMarquee from './components/RecruitersMarquee';
import OfferingsSection from './components/OfferingsSection';
import EventsSection from './components/EventsSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';

// Faculty to form course mapping
const facultyToCourseMap = {
  advancedTech: 'Advanced Technology & Research',
  engineering: 'Engineering',
  it: 'IT & Computer Science',
  medicine: 'Medicine (MBBS / MD / MS)',
  ayurveda: 'Ayurveda (BAMS / MD / MS)',
  homoeopathy: 'Homoeopathy (BHMS / MD)',
  pharmacy: 'Pharmacy (D.Pharm / B.Pharm / Pharm D)',
  nursing: 'Nursing (ANM / GNM / B.Sc)',
  physiotherapy: 'Physiotherapy (BPT)',
  alliedHealth: 'Allied Healthcare Sciences',
  commerce: 'Commerce & Management',
  professionalStudies: 'Professional Studies (BFSI / BBA / B.Sc IT)',
  science: 'Science (B.Sc / M.Sc / Ph.D)',
  investigativeScience: 'Investigative & Applied Science (Forensics / Cyber)',
  design: 'Design (D.Des / B.Des / M.Des)',
  arts: 'Arts & Humanities (BA / MA)',
  law: 'Law (LLB / LLM)',
  education: 'Education (B.Ed / D.El.Ed)'
};

export default function App() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [applyRequest, setApplyRequest] = useState(null);

  const handleToggleDrawer = () => {
    setIsDrawerOpen((prev) => !prev);
  };

  const handleOpenDrawer = () => {
    setIsDrawerOpen(true);
  };

  const handleSelectFaculty = (faculty) => {
    setSelectedFaculty(faculty);
  };

  const handleCloseFacultyModal = () => {
    setSelectedFaculty(null);
  };

  const handleApplyFromFaculty = (faculty) => {
    if (selectedFaculty) setSelectedFaculty(null);
    const matchedCourse = faculty?.courseOption || facultyToCourseMap[faculty?.id] || 'Engineering';
    setSelectedCourse(matchedCourse);
    setApplyRequest({ course: matchedCourse });
    setIsDrawerOpen(true);
  };

  return (
    <div className="app-root">
      <Loader />
      <Header onOpenDrawer={handleOpenDrawer} />

      <main id="mainContent">
        <HeroSlider />
        <ApplyDrawer
          isOpen={isDrawerOpen}
          onToggle={handleToggleDrawer}
          initialCourse={selectedCourse}
          applyRequest={applyRequest}
        />
        <AccreditationSection />
        <AboutSection />
        <CounterSection />
        <FacultySection 
          onSelectFaculty={handleSelectFaculty} 
          onApply={handleApplyFromFaculty}
        />
        <RecruitersMarquee />
        <OfferingsSection />
        <EventsSection onApply={handleOpenDrawer} />
        <FaqSection />
      </main>

      <Footer />

      <FacultyModal
        faculty={selectedFaculty}
        onClose={handleCloseFacultyModal}
        onApply={handleApplyFromFaculty}
      />
    </div>
  );
}
