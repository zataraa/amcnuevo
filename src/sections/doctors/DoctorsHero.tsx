import InnerPageHeader from '../../components/InnerPageHeader';
import { useLanguage } from '../../context/LanguageContext';
import amcExterior from '../../assets/amc/amc-exterior.jpg';

export default function DoctorsHero() {
  const { t } = useLanguage();
  const h = t.doctorsPage.hero;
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
