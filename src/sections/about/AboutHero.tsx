import InnerPageHeader from '../../components/InnerPageHeader';
import { useLanguage } from '../../context/LanguageContext';
import amcExterior from '../../assets/amc/about/about-hero-exterior.jpg';

export default function AboutHero() {
  const { t } = useLanguage();
  const h = t.aboutPage.hero;
  return (
    <InnerPageHeader
      eyebrow={h.eyebrow}
      title={h.title}
      subtitle={h.subtitle}
      breadcrumb="About Us"
      image={amcExterior}
      imageAlt="AMC Hospitals exterior in Cabo San Lucas"
    />
  );
}
