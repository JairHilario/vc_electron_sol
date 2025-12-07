import React from 'react';

function Hero() {
  return (
    <section className="relative w-full h-screen">
      {/* Imagem de fundo */}
      <img
        src="/img/Hero.jpg"
        alt="Imagem de fundo da VC Electron Soluctions"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay escuro + conteúdo */}
      <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center px-4 text-center">
        {/* Texto com borda branca */}
        <h1 className="text-white text-3xl sm:text-5xl font-bold border-4 border-white px-6 py-4">
          VC <span className="text-orange-500">ELECTRON</span> SOLUCTIONS
        </h1>

        {/* Seta animada */}
        <div className="mt-10 animate-bounce">
          <svg
            className="w-8 h-8 sm:w-10 sm:h-10 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </section>
  );
}

export default Hero;