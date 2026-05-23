import PageShell from '../components/PageShell';
import AboutHero from '../sections/about/AboutHero';
import AboutStory from '../sections/about/AboutStory';
import AboutHistory from '../sections/about/AboutHistory';
import AboutMission from '../sections/about/AboutMission';
import AboutQuality from '../sections/about/AboutQuality';
import AboutTeamPreview from '../sections/about/AboutTeamPreview';
import AboutFacilities from '../sections/about/AboutFacilities';
import AboutStats from '../sections/about/AboutStats';
import AboutCTA from '../sections/about/AboutCTA';

export default function AboutPage() {
  return (
    <PageShell>
      <AboutHero />
      <AboutStory />
      <AboutHistory />
      <AboutMission />
      <AboutQuality />
      <AboutTeamPreview />
      <AboutFacilities />
      <AboutStats />
      <AboutCTA />
    </PageShell>
  );
}
