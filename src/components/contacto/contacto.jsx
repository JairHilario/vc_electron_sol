import React from 'react';
import emailjs from 'emailjs-com';

function Contacto() {
  function handleSubmit(e) {
    e.preventDefault();

    emailjs.sendForm(
      'service_fqpl23i',       // Service ID
      'contact_form',          // Template ID
      e.target,
      'Vf-6ffcY5CxiOuMdo'      // Public Key
    ).then(() => {
      alert('Mensagem enviada com sucesso!');
    }).catch((error) => {
      alert('Erro ao enviar: ' + error.text);
    });

    e.target.reset();
  }

  return (
    <section className="bg-neutral-900 text-white pt-20 px-6">
      <div className="max-w-5xl mx-auto space-y-20">

        {/* Conheça Vinodio Cofe */}
        <div id="fundador" className="text-center max-w-3xl mx-auto" data-aos="fade-up">
          <img
            src="/img/vinodio.jpg"
            alt="Vinodio Cofe"
            className="w-40 h-40 mx-auto mb-4 rounded-full object-cover border-2 border-orange-500 shadow-md"
          />
          <h2 className="text-3xl font-bold text-orange-500 mb-1">Conheça Vinodio Cofe</h2>
          <p className="italic text-orange-300 mb-4">“Transformar energia em soluções é mais que um trabalho — é uma missão.”</p>
          <p className="text-gray-300 text-base leading-relaxed">
            Vinodio Cofe é o fundador visionário da <span className="font-semibold text-white">VC ELECTRON SOLUCTIONS</span>. Com uma trajetória marcada por dedicação, inovação e compromisso com a excelência, Vinodio transformou sua paixão por tecnologia elétrica em uma empresa que entrega soluções inteligentes e confiáveis para residências, comércios e indústrias. Sua liderança inspira uma equipe focada em qualidade, segurança e evolução constante.
          </p>
        </div>

        {/* Formulário de Contato */}
        <div id="contacto" className="bg-neutral-800 p-8 rounded-lg shadow-lg" data-aos="fade-up" data-aos-delay="100">
          <h2 className="text-3xl font-bold text-orange-500 mb-6 text-center">Entre em Contato</h2>
          <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="text"
                name="name"
                placeholder="Seu nome"
                required
                className="w-full p-3 rounded bg-neutral-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <input
                type="email"
                name="email"
                placeholder="Seu e-mail"
                required
                className="w-full p-3 rounded bg-neutral-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <textarea
              name="message"
              rows="5"
              placeholder="Sua mensagem"
              required
              className="w-full p-3 rounded bg-neutral-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
            ></textarea>
            <div className="text-center">
              <button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-full transition"
              >
                Enviar Mensagem
              </button>
            </div>
          </form>
        </div>

      </div>
    </section>
  );
}

export default Contacto;