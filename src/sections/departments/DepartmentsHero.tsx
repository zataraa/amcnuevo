import InnerPageHeader from '../../components/InnerPageHeader';
import { useLanguage } from '../../context/LanguageContext';
import amcAerial from '../../assets/amc/amc-aerial.jpg';

export default function DepartmentsHero() {
  const { t } = useLanguage();
  const h = t.departmentsPage.hero;
  return (
    <InnerPageHeader
      eyebrow={h.eyebrow}
      title={h.title}
      subtitle={h.subtitle}
      breadcrumb={h.breadcrumb}
      image={amcAerial}
      imageAlt="AMC Hospitals campus aerial view"
    />
  );
}
