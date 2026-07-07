import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import About from './components/About';
import WhatSetsUsApart from './components/WhatSetsUsApart';
import TrainSmarter from './components/TrainSmarter';
import ExperienceFitness from './components/ExperienceFitness';
import Trainers from './components/Trainers';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

export default function App() {
  return (
    <div style={{ background: '#0a0a0a', color: 'white', fontFamily: 'Inter, sans-serif' }}>
      <Navbar />
      <Hero />
      <StatsBar />
      <About />
      <WhatSetsUsApart />
      <TrainSmarter />
      <ExperienceFitness />
      <Trainers />
      <Testimonials />
      <Pricing />
      <Newsletter />
      <Footer />
    </div>
  );
}
