import { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Header from './components/Header';
import HeroSlider from './components/HeroSlider';
import Home from './components/Home';
import About from './components/About';
import Facilities from './components/Facilities';
import Course from './components/Course';
import Teachers from './components/Teachers';
import Admission from './components/Admission';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

const VALID_SECTIONS = ['home', 'about', 'facilities', 'course', 'teachers', 'admission', 'gallery', 'contact'];

function getInitialNavigationState() {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'online-admission' || hash === 'admission') {
    return { section: 'admission', tab: 'online', openModal: true };
  }
  if (hash && VALID_SECTIONS.includes(hash)) {
    return { section: hash, tab: 'online', openModal: false };
  }
  return { section: 'home', tab: 'online', openModal: false };
}

function App() {
  const [initialNav] = useState(getInitialNavigationState);
  const [activeSection, setActiveSection] = useState(initialNav.section);
  const [isAdmissionOpen, setIsAdmissionOpen] = useState(initialNav.openModal);
  const [admissionTab, setAdmissionTab] = useState(initialNav.tab);
  const [admissionCategory, setAdmissionCategory] = useState('academic');
  const [selectedGrade, setSelectedGrade] = useState('');
  const [selectedNonAcademic, setSelectedNonAcademic] = useState('');
  const [selectedVoc, setSelectedVoc] = useState('');
  const [admissionFormStep, setAdmissionFormStep] = useState(1);
  const [submittedReceipt, setSubmittedReceipt] = useState(null);

  const navigateToAdmission = (tab = 'online', category, item) => {
    setActiveSection('admission');
    setAdmissionTab(tab);
    if (category) {
      setAdmissionCategory(category);
      setSubmittedReceipt(null);
      setAdmissionFormStep(1);
      if (category === 'academic' && item) {
        setSelectedGrade(item);
      } else if (category === 'non-academic' && item) {
        setSelectedNonAcademic(item);
      } else if (category === 'voc' && item) {
        setSelectedVoc(item);
      }
    }
    setIsAdmissionOpen(true);
  };

  useEffect(() => {
    // Initialize AOS
    AOS.init({
      duration: 700,
      once: true,
      offset: 40,
      easing: 'ease-out-cubic',
    });
    AOS.refresh();
  }, []);

  useEffect(() => {
    if (!isAdmissionOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsAdmissionOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isAdmissionOpen]);

  return (
    <>
      <Header
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onOpenOnlineAdmission={(category, item) => navigateToAdmission('online', category, item)}
      />
      <main>
        <HeroSlider onOpenOnlineAdmission={() => navigateToAdmission('online')} />
        <Home />
        <About />
        <Facilities />
        <Course onSelectCourse={(category, item) => navigateToAdmission('online', category, item)} />
        <Teachers />
        <Gallery />
      </main>
      <Footer onOpenOnlineAdmission={() => navigateToAdmission('online')} />
      {isAdmissionOpen && (
        <Admission
          activeTab={admissionTab}
          setActiveTab={setAdmissionTab}
          admissionCategory={admissionCategory}
          setAdmissionCategory={setAdmissionCategory}
          selectedGrade={selectedGrade}
          setSelectedGrade={setSelectedGrade}
          selectedNonAcademic={selectedNonAcademic}
          setSelectedNonAcademic={setSelectedNonAcademic}
          selectedVoc={selectedVoc}
          setSelectedVoc={setSelectedVoc}
          formStep={admissionFormStep}
          setFormStep={setAdmissionFormStep}
          submittedApp={submittedReceipt}
          setSubmittedApp={setSubmittedReceipt}
          onClose={() => setIsAdmissionOpen(false)}
        />
      )}
    </>
  );
}

export default App;
