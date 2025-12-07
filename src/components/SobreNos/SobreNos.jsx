import React from 'react';

function SobreNos() {
  return (
    <section id="sobre" className="bg-black text-white py-20 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Texto com animação */}
        <div data-aos="fade-right">
          <h2 className="text-4xl font-bold mb-6 text-orange-500">Sobre Nós</h2>
          <p className="text-lg leading-relaxed mb-4">
            A <span className="font-semibold text-white">VC ELECTRON SOLUCTIONS</span> é uma empresa especializada em soluções elétricas e automação, comprometida com a excelência, segurança e inovação.
          </p>
          <p className="text-lg leading-relaxed text-gray-300">
            Atuamos com responsabilidade em instalações elétricas, automação residencial e industrial, e manutenção de sistemas. Nosso objetivo é transformar energia em soluções inteligentes para o seu dia a dia.
          </p>
        </div>

        {/* Imagens com animações alternadas */}
        <div className="grid grid-cols-2 gap-4">
          <img
            src="/img/electric-4198293.jpg"
            alt="Equipe técnica"
            className="rounded-lg object-cover w-full h-48"
            data-aos="fade-left"
            data-aos-delay="50"
          />
          <img
            src="/img/iron-5029417_1920.jpg"
            alt="Automação industrial"
            className="rounded-lg object-cover w-full h-48"
            data-aos="fade-up"
            data-aos-delay="100"
          />
          <img
            src="/img/energy-259725_1920.jpg"
            alt="Instalação elétrica"
            className="rounded-lg object-cover w-full h-48"
            data-aos="fade-right"
            data-aos-delay="150"
          />
          <img
            src="/img/diy-981404_1920.jpg"
            alt="Manutenção de equipamentos"
            className="rounded-lg object-cover w-full h-48"
            data-aos="fade-down"
            data-aos-delay="200"
          />
        </div>
      </div>
    </section>
  );
}

export default SobreNos;