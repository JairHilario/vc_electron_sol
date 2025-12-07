import React from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaInstagram } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="bg-black text-gray-300 py-10 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center md:text-left">
        {/* Localização */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-2">Localização</h4>
          <p className="flex items-center justify-center md:justify-start gap-2">
            <FaMapMarkerAlt className="text-orange-500" />
            Maputo, Moçambique
          </p>
        </div>

        {/* Contato */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-2">Contato</h4>
          <p className="flex items-center justify-center md:justify-start gap-2">
            <FaPhoneAlt className="text-orange-500" />
            +258 84/87 501 4562
          </p>
          <p className="flex items-center justify-center md:justify-start gap-2 mt-2">
            <FaEnvelope className="text-orange-500" />
            vinodiocofe@gmail.com
          </p>
        </div>

        {/* Direitos autorais */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-2">VC ELECTRON SOLUCTIONS</h4>
          <p>© {new Date().getFullYear()} Todos os direitos reservados.</p>
          <p className="text-sm text-gray-500 mt-1 flex items-center justify-center md:justify-start gap-2">
            Desenvolvido por
            <a
              href="www.linkedin.com/in/jair-hilário-209915320"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-500 hover:underline flex items-center gap-1"
            >
              <FaInstagram className="text-orange-500" />
              Jair Hilario
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;