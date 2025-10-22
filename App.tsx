
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import CoreValues from './components/CoreValues';
import PracticeAreas from './components/PracticeAreas';
import Expertise from './components/Expertise';
import Commitment from './components/Commitment';
import Statistics from './components/Statistics';
import Process from './components/Process';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import AppointmentForm from './components/AppointmentForm';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-[#0d1a26] text-gray-200 antialiased">
      <Header />
      <main>
        <Hero />
        <About />
        <CoreValues />
        <PracticeAreas />
        <Expertise />
        <Commitment />
        <Statistics />
        <Process />
        <Team />
        <Testimonials />
        <AppointmentForm />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default App;
