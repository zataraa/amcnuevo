import PageShell from '../components/PageShell';
import FacilitiesHero from '../sections/facilities/FacilitiesHero';
import FacilitiesOverview from '../sections/facilities/FacilitiesOverview';
import FacilitiesKeyAreas from '../sections/facilities/FacilitiesKeyAreas';
import FacilitiesTechnology from '../sections/facilities/FacilitiesTechnology';
import FacilitiesGallery from '../sections/facilities/FacilitiesGallery';
import FacilitiesAmenities from '../sections/facilities/FacilitiesAmenities';
import FacilitiesCTA from '../sections/facilities/FacilitiesCTA';

export default function OurFacilitiesPage() {
  return (
    <PageShell>
      <FacilitiesHero />
      <FacilitiesOverview />
      <FacilitiesKeyAreas />
      <FacilitiesTechnology />
      <FacilitiesGallery />
      <FacilitiesAmenities />
      <FacilitiesCTA />
    </PageShell>
  );
}
