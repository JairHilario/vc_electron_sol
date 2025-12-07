import React from 'react';
import { FaHome, FaBuilding, FaIndustry, FaTools, FaProjectDiagram, FaSolarPanel } from 'react-icons/fa';

function Solucoes() {
  return (
    <section id="solucoes" className="bg-black text-white py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12 text-orange-500" data-aos="fade-up">Soluções Personalizadas</h2>

        <div className="grid md:grid-cols-3 gap-10">
          {/* Solução 1 */}
          <div className="bg-neutral-800 p-6 rounded-lg shadow-md hover:shadow-orange-500/30 transition" data-aos="fade-right" data-aos-delay="50">
            <FaHome className="text-orange-500 text-4xl mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-2">Residências Inteligentes</h3>
            <p className="text-gray-300 text-sm">Automação de iluminação, climatização e segurança com controle por app ou comando de voz.</p>
          </div>

          {/* Solução 2 */}
          <div className="bg-neutral-800 p-6 rounded-lg shadow-md hover:shadow-orange-500/30 transition" data-aos="fade-up" data-aos-delay="100">
            <FaBuilding className="text-orange-500 text-4xl mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-2">Condomínios e Prédios</h3>
            <p className="text-gray-300 text-sm">Iluminação automatizada, sensores de presença e controle de acesso para áreas comuns.</p>
          </div>

          {/* Solução 3 */}
          <div className="bg-neutral-800 p-6 rounded-lg shadow-md hover:shadow-orange-500/30 transition" data-aos="fade-left" data-aos-delay="150">
            <FaIndustry className="text-orange-500 text-4xl mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-2">Indústrias Eficientes</h3>
            <p className="text-gray-300 text-sm">Automação de processos, controle de carga e monitoramento de consumo energético.</p>
          </div>

          {/* Solução 4 */}
          <div className="bg-neutral-800 p-6 rounded-lg shadow-md hover:shadow-orange-500/30 transition" data-aos="fade-right" data-aos-delay="200">
            <FaTools className="text-orange-500 text-4xl mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-2">Modernização de Instalações</h3>
            <p className="text-gray-300 text-sm">Atualização de sistemas elétricos antigos com segurança e conformidade com normas técnicas.</p>
          </div>

          {/* Solução 5 */}
          <div className="bg-neutral-800 p-6 rounded-lg shadow-md hover:shadow-orange-500/30 transition" data-aos="fade-up" data-aos-delay="250">
            <FaSolarPanel className="text-orange-500 text-4xl mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-2">Soluções Sustentáveis</h3>
            <p className="text-gray-300 text-sm">Integração com energia solar, sensores de presença e sistemas de economia energética.</p>
          </div>

          {/* Solução 6 */}
          <div className="bg-neutral-800 p-6 rounded-lg shadow-md hover:shadow-orange-500/30 transition" data-aos="fade-left" data-aos-delay="300">
            <FaProjectDiagram className="text-orange-500 text-4xl mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-2">Projetos Personalizados</h3>
            <p className="text-gray-300 text-sm">Desenvolvimento de soluções sob medida para residências, comércios e indústrias.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Solucoes;