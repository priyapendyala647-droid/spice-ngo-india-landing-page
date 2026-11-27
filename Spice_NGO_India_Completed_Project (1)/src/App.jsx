import React from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Work from './components/Work.jsx';
import RegistrationForm from './components/RegistrationForm.jsx';
import Footer from './components/Footer.jsx';
import './styles/base.css';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Work />
        <section className="impact" id="impact" aria-labelledby="impact-title">
          <div className="content-wrap impact__inner">
            <p className="eyebrow">Our impact</p>
            <h2 id="impact-title">Small actions. Meaningful progress.</h2>
            <p>Small, consistent acts of participation help local initiatives move forward.</p>
          </div>
        </section>
        <section className="about" id="about" aria-labelledby="about-title">
          <div className="content-wrap about__inner">
            <p className="eyebrow">About Spice NGO India</p>
            <h2 id="about-title">Community begins with people like you.</h2>
            <p>We connect community-minded people with programmes focused on practical local needs.</p>
          </div>
        </section>
        <RegistrationForm />
      </main>
      <Footer />
    </>
  );
}
