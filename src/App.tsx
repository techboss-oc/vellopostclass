import { ScrollProgressBar } from './components/ui/MotionPrimitives';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { OpportunitySection } from './components/OpportunitySection';
import { ScholarshipBenefits } from './components/ScholarshipBenefits';
import { Curriculum } from './components/Curriculum';
import { VellopostShowcase } from './components/VellopostShowcase';
import { ClientAcquisition } from './components/ClientAcquisition';
import { ResourceBundle } from './components/ResourceBundle';
import { TargetAudience } from './components/TargetAudience';
import { ApplicationSteps } from './components/ApplicationSteps';
import { ScholarshipUrgency } from './components/ScholarshipUrgency';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { MobileStickyCTA } from './components/MobileStickyCTA';
import { RecentSignupToast } from './components/RecentSignupToast';

export function App() {
  return (
    <div className="min-h-screen bg-[#08090a] text-[#f4f4f5]">
      <ScrollProgressBar />
      <AnnouncementBar />
      <Navbar />
      <main>
        <Hero />
        <OpportunitySection />
        <ScholarshipBenefits />
        <Curriculum />
        <VellopostShowcase />
        <ClientAcquisition />
        <ResourceBundle />
        <TargetAudience />
        <ApplicationSteps />
        <ScholarshipUrgency />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <RecentSignupToast />
      <MobileStickyCTA />
    </div>
  );
}

export default App;
