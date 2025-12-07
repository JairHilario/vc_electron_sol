import React, { useEffect } from 'react';
import NavBar from './components/NavBar/NavBar';
import Hero from './components/Hero/Hero';
import SobreNos from './components/SobreNos/SobreNos';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Servicos from './components/Servicos/Servicos';
import Solucoes from './components/Solucoes/Solucoes';
import Contacto from './components/Contacto/Contacto';
import Footer from './components/Footer/Footer';





function App() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div>
      <NavBar />
      <Hero />
      <SobreNos />
      <Servicos />
      <Solucoes />
      <Contacto />
      <Footer />
    </div>
  );
}

export default App;