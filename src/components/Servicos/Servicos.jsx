import React from 'react';
import { FaBolt, FaTools, FaHome, FaLightbulb, FaPlug, FaCogs } from 'react-icons/fa';

function Servicos() {
  return (
    <section id="servicos" className="bg-neutral-950 text-white py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12 text-orange-500" data-aos="zoom-in">Nossos Serviços</h2>

        <div className="grid md:grid-cols-3 gap-10">
          {/* Serviço 1 */}
          <div
            className="bg-gradient-to-br from-neutral-800 to-neutral-900 p-6 rounded-xl border border-neutral-700 hover:scale-105 hover:rotate-1 transition-transform duration-300 shadow-lg"
            data-aos="flip-left"
            data-aos-delay="50"
          >
            <FaBolt className="text-orange-500 text-4xl mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-2">Instalação Elétrica</h3>
            <p className="text-gray-300 text-sm">Projetos e execuções seguras para residências, comércios e indústrias.</p>
          </div>

          {/* Serviço 2 */}
          <div
            className="bg-gradient-to-br from-neutral-800 to-neutral-900 p-6 rounded-xl border border-neutral-700 hover:scale-105 hover:-rotate-1 transition-transform duration-300 shadow-lg"
            data-aos="flip-left"
            data-aos-delay="100"
          >
            <FaTools className="text-orange-500 text-4xl mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-2">Montagem de Quadros</h3>
            <p className="text-gray-300 text-sm">Montagem e organização de quadros de distribuição com segurança e eficiência.</p>
          </div>

          {/* Serviço 3 */}
          <div
            className="bg-gradient-to-br from-neutral-800 to-neutral-900 p-6 rounded-xl border border-neutral-700 hover:scale-105 hover:rotate-1 transition-transform duration-300 shadow-lg"
            data-aos="flip-left"
            data-aos-delay="150"
          >
            <FaHome className="text-orange-500 text-4xl mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-2">Automação Residencial</h3>
            <p className="text-gray-300 text-sm">Controle inteligente de iluminação, climatização e segurança para sua casa.</p>
          </div>

          {/* Serviço 4 */}
          <div
            className="bg-gradient-to-br from-neutral-800 to-neutral-900 p-6 rounded-xl border border-neutral-700 hover:scale-105 hover:-rotate-1 transition-transform duration-300 shadow-lg"
            data-aos="flip-left"
            data-aos-delay="200"
          >
            <FaCogs className="text-orange-500 text-4xl mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-2">Automação Industrial</h3>
            <p className="text-gray-300 text-sm">Soluções para otimizar processos industriais com tecnologia e precisão.</p>
          </div>

          {/* Serviço 5 */}
          <div
            className="bg-gradient-to-br from-neutral-800 to-neutral-900 p-6 rounded-xl border border-neutral-700 hover:scale-105 hover:rotate-1 transition-transform duration-300 shadow-lg"
            data-aos="flip-left"
            data-aos-delay="250"
          >
            <FaLightbulb className="text-orange-500 text-4xl mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-2">Iluminação e Luminárias</h3>
            <p className="text-gray-300 text-sm">Instalação e substituição de luminárias com foco em eficiência e estética.</p>
          </div>

          {/* Serviço 6 */}
          <div
            className="bg-gradient-to-br from-neutral-800 to-neutral-900 p-6 rounded-xl border border-neutral-700 hover:scale-105 hover:-rotate-1 transition-transform duration-300 shadow-lg"
            data-aos="flip-left"
            data-aos-delay="300"
          >
            <FaPlug className="text-orange-500 text-4xl mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-2">Tomadas e Interruptores</h3>
            <p className="text-gray-300 text-sm">Troca e instalação de pontos elétricos com acabamento profissional.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Servicos;