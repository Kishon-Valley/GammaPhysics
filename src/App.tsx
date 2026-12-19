import { lazy, Suspense, useEffect, useState } from 'react';
import { Menu, X, Book, BookOpen, Brain, Microscope, Heart, GraduationCap } from 'lucide-react';
import { Routes, Route, Link, useLocation, useParams } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { ThemeToggle } from './components/ThemeToggle';
import { RouteMeta } from './components/RouteMeta';
import { LEARNING_PATH_IDS } from './data/topics';

// Each page is loaded only when visited, so the first page view stays small.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const named = <K extends string>(loader: () => Promise<Record<K, React.ComponentType<any>>>, key: K) =>
  lazy(() => loader().then((m) => ({ default: m[key] })));

const LandingPage = named(() => import('./pages/LandingPage'), 'LandingPage');
const ConceptsPage = named(() => import('./pages/ConceptsPage'), 'ConceptsPage');
const DefinitionsPage = named(() => import('./pages/DefinitionsPage'), 'DefinitionsPage');
const TopicPage = named(() => import('./pages/TopicPage'), 'TopicPage');
const ContactPage = named(() => import('./pages/ContactPage'), 'ContactPage');
const DonatePage = named(() => import('./pages/DonatePage'), 'DonatePage');
const SimulationsPage = named(() => import('./pages/SimulationsPage'), 'SimulationsPage');
const SimulationPage = lazy(() => import('./pages/SimulationPage'));
const PracticePage = lazy(() => import('./pages/PracticePage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const ApCoursePage = lazy(() => import('./pages/ApCoursePage'));
const ApUnitPage = lazy(() => import('./pages/ApUnitPage'));
const PracticeSetPage = lazy(() => import('./pages/PracticeSetPage'));
const FreeFallPage = lazy(() => import('./pages/FreeFallPage'));
const EmbedPage = lazy(() => import('./pages/EmbedPage'));
const ClassicalMechanicsContents = lazy(() => import('./pages/ClassicalMechanicsContents'));
const MarkdownContentPage = lazy(() => import('./pages/MarkdownContentPage'));

/** /topic/:sectionId: a learning-path notes page for the main topics, the older topic page otherwise. */
const TopicRoute = () => {
  const { sectionId } = useParams();
  return sectionId && LEARNING_PATH_IDS.includes(sectionId) ? <MarkdownContentPage contentType="topic" /> : <TopicPage />;
};
const WavesAndOscillationsContents = lazy(() => import('./pages/WavesAndOscillationsContents'));
const ElectromagnetismContents = lazy(() => import('./pages/ElectromagnetismContents'));
const QuantumPhysicsContents = lazy(() => import('./pages/QuantumPhysicsContents'));
const QuantumPhysicsMarkdownContents = lazy(() => import('./pages/QuantumPhysicsMarkdownContents'));
const LightContents = lazy(() => import('./pages/LightContents'));
const PassSalesPage = lazy(() => import('./pages/PassSalesPage'));
const PassHomePage = lazy(() => import('./pages/PassHomePage'));
const PassSetPage = lazy(() => import('./pages/PassSetPage'));
const PassRestorePage = lazy(() => import('./pages/PassRestorePage'));
const TermsPage = lazy(() => import('./pages/LegalPages').then((m) => ({ default: m.TermsPage })));
const ChangelogPage = lazy(() => import('./pages/ChangelogPage'));
const TeachersPage = lazy(() => import('./pages/TeachersPage'));
const PrintPage = lazy(() => import('./pages/PrintPage'));
const PrivacyPage = lazy(() => import('./pages/LegalPages').then((m) => ({ default: m.PrivacyPage })));

const PageFallback = () => <div className="min-h-[60vh]" aria-busy="true" />;

const navigationItems = [
  { icon: GraduationCap, label: 'AP Physics', path: '/ap-physics-1' },
  { icon: Book, label: 'Concepts', path: '/concepts' },
  { icon: Microscope, label: 'Simulations', path: '/simulations' },
  { icon: Brain, label: 'Free Fall', path: '/free-fall' },
  { icon: BookOpen, label: 'Definitions', path: '/definitions' },
];

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu whenever the page changes (links, back/forward).
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Embeddable simulations (for teachers' sites and LMSs): no site menu or footer.
  if (pathname.startsWith('/embed/')) {
    return (
      <ThemeProvider>
        <RouteMeta />
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/embed/simulations/:slug" element={<EmbedPage />} />
          </Routes>
        </Suspense>
      </ThemeProvider>
    );
  }

  // Printable sheets: no site menu or footer, always light.
  if (pathname.startsWith('/print/')) {
    return (
      <>
        <RouteMeta />
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/print/:course/:unit" element={<PrintPage />} />
          </Routes>
        </Suspense>
      </>
    );
  }

  return (
    <ThemeProvider>
        <div className="min-h-screen text-gray-900 bg-white transition-colors dark:bg-gray-900 dark:text-gray-100">
          <nav className="bg-white shadow-lg dark:bg-gray-800">
            <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                <div className="flex items-center">
                  <Link to="/" className="flex items-center">
                    <img src="/images/GammaphysicsLogo.jpg" alt="GammaPhysics Logo" className="w-8 h-8 rounded-full" />
                    <span className="ml-2 text-xl font-bold">GammaPhysics</span>
                  </Link>
                </div>
                
                <div className="flex items-center gap-3 lg:gap-6">
                  {/* Desktop Navigation */}
                  <div className="hidden items-center space-x-6 lg:flex">
                    {navigationItems.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="flex items-center whitespace-nowrap text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
                      >
                        <item.icon className="mr-2 w-5 h-5" aria-hidden="true" />
                        {item.label}
                      </Link>
                    ))}
                    {/* Separate Donate Button */}
                    <Link
                      to="/donate"
                      className="flex items-center px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                    >
                      <Heart className="mr-2 w-5 h-5" aria-hidden="true" />
                      Donate
                    </Link>
                  </div>

                  {/* In the nav row (not fixed), so it never covers the menu button or Donate. */}
                  <ThemeToggle />

                  {/* Mobile menu button */}
                  <button
                    type="button"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-menu"
                    className="p-2 text-gray-600 rounded-md lg:hidden hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-100 dark:hover:bg-gray-700"
                  >
                    {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                  </button>
                </div>
              </div>

              {/* Mobile Navigation Menu */}
              {isMenuOpen && (
                <div id="mobile-menu" className="lg:hidden">
                  <div className="px-2 pt-2 pb-3 space-y-1">
                    {navigationItems.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setIsMenuOpen(false)}
                        className="flex items-center px-3 py-2 text-gray-600 rounded-md hover:text-blue-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-blue-400 dark:hover:bg-gray-700"
                      >
                        <item.icon className="mr-2 w-5 h-5" aria-hidden="true" />
                        {item.label}
                      </Link>
                    ))}
                    {/* Mobile Donate Button */}
                    <Link
                      to="/donate"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center px-3 py-2 mt-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                    >
                      <Heart className="mr-2 w-5 h-5" aria-hidden="true" />
                      Donate
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </nav>

          <main className="px-4 py-8 mx-auto max-w-7xl sm:px-6 lg:px-8">
            <RouteMeta />
            <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/concepts" element={<ConceptsPage />} />

              <Route path="/free-fall" element={<FreeFallPage />} />
              <Route path="/definitions" element={<DefinitionsPage />} />
              <Route path="/contact" element={<ContactPage />} />
                            <Route path="/donate" element={<DonatePage />} />
              <Route path="/simulations" element={<SimulationsPage />} />
              <Route path="/simulations/oscillations" element={<SimulationPage slug="oscillations" />} />
              <Route path="/simulations/newtonian-mechanics" element={<SimulationPage slug="newtonian-mechanics" />} />
              <Route path="/simulations/conservation-laws" element={<SimulationPage slug="conservation-laws" />} />
              <Route path="/practice" element={<PracticePage />} />
              <Route path="/practice/:topic" element={<PracticePage />} />
              <Route path="/practice/:course/:unit" element={<PracticeSetPage />} />
              <Route path="/topic/:sectionId" element={<TopicRoute />} />
              
              {/* Classical Mechanics Routes */}
              <Route path="/classical-mechanics" element={<ClassicalMechanicsContents />} />
              <Route path="/content/classical-mechanics" element={<ClassicalMechanicsContents />} />
              <Route path="/classical-mechanics/:sectionId" element={<MarkdownContentPage />} />
              <Route 
                path="/classical-mechanics/:sectionId/:subsectionId" 
                element={<MarkdownContentPage />}
              />
              <Route 
                path="/classical-mechanics/:sectionId/:subsectionId/:contentType" 
                element={<MarkdownContentPage />}
              />

              {/* Waves and Oscillations Routes */}
              <Route path="/waves-and-oscillations" element={<WavesAndOscillationsContents />} />
              <Route path="/content/waves-and-oscillations" element={<WavesAndOscillationsContents />} />
              <Route 
                path="/waves-and-oscillations/:sectionId/:subsectionId" 
                element={<MarkdownContentPage />}
              />
              
              <Route 
                path="/waves-and-oscillations/:sectionId/:subsectionId/:contentType" 
                element={<MarkdownContentPage />}
              />

              {/* Electromagnetism Routes */}
              <Route path="/electromagnetism" element={<ElectromagnetismContents />} />
              <Route path="/electromagnetism/:sectionId/:subsectionId" element={<MarkdownContentPage />} />
              <Route 
                path="/electromagnetism/:sectionId/:subsectionId/:contentType" 
                element={<MarkdownContentPage />}
              />

              {/* Quantum Physics Routes */}
              <Route path="/quantum-physics" element={<QuantumPhysicsContents />} />
              <Route path="/content/quantum-physics" element={<QuantumPhysicsMarkdownContents />} />
              <Route path="/quantum-physics/:sectionId/:subsectionId" element={<MarkdownContentPage />} />
              <Route 
                path="/quantum-physics/:sectionId/:subsectionId/:contentType" 
                element={<MarkdownContentPage />}
              />

              {/* Light Routes */}
              <Route path="/content/light" element={<LightContents />} />
              <Route 
                path="/light/:sectionId/:subsectionId" 
                element={<MarkdownContentPage contentType="light" />} 
              />
              <Route 
                path="/light/:sectionId/:subsectionId/:contentType" 
                element={<MarkdownContentPage />}
              />

              {/* Light Applications routes */}
              <Route 
                path="/light/applications/:subsectionId" 
                element={<MarkdownContentPage contentType="light" />} 
              />

              {/* Add this route */}
              <Route path="/content/electromagnetism" element={<ElectromagnetismContents />} />
              {/* AP study guides */}
              <Route path="/ap-physics-1" element={<ApCoursePage courseSlug="ap-physics-1" />} />
              <Route path="/ap-physics-1/:unitSlug" element={<ApUnitPage courseSlug="ap-physics-1" />} />
              <Route path="/ap-physics-2" element={<ApCoursePage courseSlug="ap-physics-2" />} />
              <Route path="/ap-physics-2/:unitSlug" element={<ApUnitPage courseSlug="ap-physics-2" />} />

              {/* Thermodynamics and modern physics notes */}
              <Route path="/thermodynamics/:sectionId/:subsectionId" element={<MarkdownContentPage />} />
              <Route path="/modern-physics/:sectionId/:subsectionId" element={<MarkdownContentPage />} />

              {/* AP Physics Exam Pass */}
              <Route path="/ap-physics-pass" element={<PassSalesPage />} />
              <Route path="/pass" element={<PassHomePage />} />
              <Route path="/pass/restore" element={<PassRestorePage />} />
              <Route path="/pass/:course/:unit" element={<PassSetPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/changelog" element={<ChangelogPage />} />
              <Route path="/teachers" element={<TeachersPage />} />

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
            </Suspense>
          </main>

          <footer className="px-4 py-8 mt-8 text-sm text-gray-600 border-t border-gray-200 dark:border-gray-800 dark:text-gray-400">
            <div className="flex flex-wrap gap-x-6 gap-y-2 mx-auto max-w-7xl">
              <Link to="/ap-physics-pass" className="hover:text-blue-600">AP Physics Exam Pass</Link>
              <Link to="/teachers" className="hover:text-blue-600">For teachers</Link>
              <Link to="/contact" className="hover:text-blue-600">Contact</Link>
              <Link to="/terms" className="hover:text-blue-600">Terms</Link>
              <Link to="/privacy" className="hover:text-blue-600">Privacy</Link>
              <Link to="/changelog" className="hover:text-blue-600">Corrections log</Link>
            </div>
            <p className="mx-auto mt-3 max-w-7xl">
              AP® is a trademark registered by the College Board, which is not affiliated with, and does not endorse, GammaPhysics.
            </p>
          </footer>
        </div>
    </ThemeProvider>
  );
}

export default App;