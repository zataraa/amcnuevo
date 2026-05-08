import InnerPageHeader from '../../components/InnerPageHeader';
import { useLanguage } from '../../context/LanguageContext';
import amcExterior from '../../assets/amc/amc-exterior.jpg';

export default function ServicesHero() {
  const { t } = useLanguage();
  const h = t.servicesPage.hero;

  return (
    <InnerPageHeader
      eyebrow={h.eyebrow}
      title={h.title}
      subtitle={h.subtitle}
      breadcrumb={h.breadcrumb}
      image={amcExterior}
      imageAlt="AMC Hospitals exterior in Cabo San Lucas"
    />
  );
}
