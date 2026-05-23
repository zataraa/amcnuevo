import InnerPageHeader from '../../components/InnerPageHeader';
import { useLanguage } from '../../context/LanguageContext';
import amcRoom from '../../assets/amc/home-commitment-room.webp';

export default function FacilitiesHero() {
  const { t } = useLanguage();
  const h = t.facilitiesPage.hero;

  return (
    <InnerPageHeader
      eyebrow={h.eyebrow}
      title={h.title}
      subtitle={h.subtitle}
      breadcrumb={h.breadcrumb}
      image={amcRoom}
      imageAlt="AMC Hospitals clinical room"
    />
  );
}
