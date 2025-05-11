import React from 'react';

export default function App() {
  return (
    <div className="bg-gradient-to-br from-gray-900 via-black to-purple-900 text-white min-h-screen font-sans overflow-hidden">
      {/* Cover Section */}
      <section className="relative flex flex-col items-center justify-center h-screen px-6 text-center">
        {/* Glitching Background Pattern */}
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <div className="w-full h-full bg-grid-pattern animate-pulse"></div>
        </div>

        {/* Title with Neon Glow and Animation */}
        <h1 className="text-6xl md:text-8xl font-extrabold relative z-10 mb-4 glitch-text">
          Vegard Studio
          <span className="glitch-layer" style={{ animationDelay: "0.2s" }}>Vegard Studio</span>
          <span className="glitch-layer" style={{ animationDelay: "0.4s" }}>Vegard Studio</span>
        </h1>

        {/* Subtitle with Fade-In Animation */}
        <p className="text-lg md:text-2xl max-w-xl mx-auto mb-10 z-10 animate-fadeIn delay-700">
          На этом сайте вы найдете множество полезных инструментов и бесплатный доступ к нейросетям.
        </p>

        {/* Animated Button with Gradient Pulse */}
        <button
          onClick={() => window.location.href = 'https://vegardcode.github.io/VegardStudio/menu.html '}
          className="z-10 px-8 py-4 text-lg font-bold text-black bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:from-pink-500 hover:via-purple-500 hover:to-blue-500 animate-pulse"
        >
          Начать
        </button>

        {/* Floating Icons / Decorative Elements */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex gap-4 z-10">
          <div className="w-5 h-5 rounded-full bg-pink-400 animate-bounce" style={{ animationDelay: "0.2s" }}></div>
          <div className="w-5 h-5 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: "0.4s" }}></div>
          <div className="w-5 h-5 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: "0.6s" }}></div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-6 bg-black bg-opacity-50 backdrop-blur-sm">
        <h2 className="text-4xl font-bold text-center mb-12 neon-glow">Наши сервисы</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {[
            "Генерация временных почт для регистрации",
            "Языковая модель для ответов на вопросы и помощи в генерации текста",
            "Бесплатная модель для генерации изображений",
            "Бесплатная модель для генерации аудио"
          ].map((service, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl shadow-lg border border-purple-600 hover:scale-105 transform transition-all duration-300 hover:shadow-purple-500/30 hover:border-purple-400 relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 opacity-0 group-hover:opacity-20 rounded-xl blur-md transition-opacity duration-300"></div>
              <p className="text-lg relative z-10">{service}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-sm text-gray-500 border-t border-gray-800 mt-auto">
        © {new Date().getFullYear()} Vegard Studio. Все права защищены.
      </footer>

      {/* Custom CSS for Animations and Effects */}
      <style jsx>{`
        @keyframes glitch {
          0% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
          100% { transform: translate(0); }
        }

        .glitch-text {
          position: relative;
          color: #fff;
          text-shadow:
            -1px -1px 0 #00ffcc,
             1px -1px 0 #ff00cc,
            -1px 1px 0 #ffcc00,
             1px 1px 0 #cc00ff;
          animation: glitch 1.5s infinite;
        }

        .glitch-layer {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          clip: rect(0, 9999px, 0, 0);
          color: transparent;
          text-shadow: none;
          animation: glitch 2s infinite;
        }

        .animate-fadeIn {
          opacity: 0;
          animation: fadeIn 1s forwards;
        }

        .delay-700 {
          animation-delay: 0.7s;
        }

        @keyframes fadeIn {
          to {
            opacity: 1;
          }
        }

        .bg-grid-pattern {
          background-image: linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px);
          background-size: 40px 40px;
        }
      `}</style>
    </div>
  );
}
