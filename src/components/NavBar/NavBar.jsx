import React, { useState } from 'react';
import './NavBar.css';

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <a
          className="text-white font-bold text-xl border-2 border-white px-4 py-2 rounded"
          href="#"
          onClick={() => setMenuOpen(false)}
        >
          VC <span className="text-orange-500">ELECTRON</span> SOLUCTIONS
        </a>

        {/* Botão de menu para celular */}
        <button
          className="text-white md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        {/* Menu de navegação */}
        <div
          className={`${
            menuOpen ? 'flex' : 'hidden'
          } flex-col md:flex md:flex-row items-center gap-4 md:gap-8 text-white`}
        >
          <a href="#" className="hover:text-gray-300" onClick={() => setMenuOpen(false)}>Início</a>
          <a href="#sobre" className="hover:text-gray-300" onClick={() => setMenuOpen(false)}>Sobre Nós</a>
          <a href="#servicos" className="hover:text-gray-300" onClick={() => setMenuOpen(false)}>Serviços</a>
          <a href="#solucoes" className="hover:text-gray-300" onClick={() => setMenuOpen(false)}>Soluções</a>

          <a
            href="#contacto"
            onClick={() => setMenuOpen(false)}
            className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-full transition-colors"
          >
            Contato
          </a>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;