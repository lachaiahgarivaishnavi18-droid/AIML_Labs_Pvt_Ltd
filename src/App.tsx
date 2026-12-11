import { Footer } from './components/Footer';
import { Header } from './components/Header';
import {
  AboutUsPage,
  CompanyProfilePage,
  FaqPage,
  NewsUpdatesPage,
  OurTeamPage,
  PrivacyLegalPage,
} from './pages/AboutPages';
import {
  AiMlSolutionsPage,
  DataSciencePage,
  OurServicesPage,
  ProjectsPortfolioPage,
} from './pages/CapabilityPages';
import { HomePage } from './pages/HomePage';
import {
  CareersPage,
  ContactUsPage,
  HrEmployeeInfoPage,
  InternshipOpportunitiesPage,
} from './pages/PeopleAndContactPages';
import { useAppRouter, type RoutePath } from './routes';

function renderRoute(path: RoutePath, navigate: (p: RoutePath) => void) {
  switch (path) {
    case '/':
      return <HomePage onNavigate={navigate} />;
    case '/about-us':
      return <AboutUsPage onNavigate={navigate} />;
    case '/company-profile':
      return <CompanyProfilePage onNavigate={navigate} />;
    case '/our-team':
      return <OurTeamPage />;
    case '/our-services':
      return <OurServicesPage onNavigate={navigate} />;
    case '/ai-ml-solutions':
      return <AiMlSolutionsPage onNavigate={navigate} />;
    case '/data-science':
      return <DataSciencePage />;
    case '/projects-portfolio':
      return <ProjectsPortfolioPage onNavigate={navigate} />;
    case '/careers':
      return <CareersPage onNavigate={navigate} />;
    case '/internship-opportunities':
      return <InternshipOpportunitiesPage onNavigate={navigate} />;
    case '/hr-employee-info':
      return <HrEmployeeInfoPage />;
    case '/news-updates':
      return <NewsUpdatesPage />;
    case '/faq':
      return <FaqPage onNavigate={navigate} />;
    case '/contact-us':
      return <ContactUsPage />;
    case '/privacy-legal':
      return <PrivacyLegalPage onNavigate={navigate} />;
  }
}

export default function App() {
  const { currentPath, routeMeta, navigate } = useAppRouter();

  return (
    <div className="bg-light-surface-bright text-slate-dark font-body min-h-screen flex flex-col">
      <Header activeSection={routeMeta.section} onNavigate={navigate} />
      <main className="flex-1">{renderRoute(currentPath, navigate)}</main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
