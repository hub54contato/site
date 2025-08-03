import { useState, useEffect, useRef } from "react";
import { Authenticated, Unauthenticated, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { SignInForm } from "./SignInForm";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Unauthenticated>
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-700">
          <div className="max-w-md w-full mx-4">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-white/20">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">HUB 54</h1>
                <p className="text-gray-300">Excelência Criativa Redefinida</p>
              </div>
              <SignInForm />
            </div>
          </div>
        </div>
      </Unauthenticated>

      <Authenticated>
        {/* Navegação */}
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
        }`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-gray-900">HUB 54</h1>
              </div>
              <div className="hidden md:block">
                <div className="ml-10 flex items-baseline space-x-8">
                  <a href="#sobre" className="text-gray-700 hover:text-gray-900 transition-colors">Sobre</a>
                  <a href="#servicos" className="text-gray-700 hover:text-gray-900 transition-colors">Serviços</a>
                  <a href="#portfolio" className="text-gray-700 hover:text-gray-900 transition-colors">Portfólio</a>
                  <a href="#depoimentos" className="text-gray-700 hover:text-gray-900 transition-colors">Depoimentos</a>
                  <a href="#contato" className="text-gray-700 hover:text-gray-900 transition-colors">Contato</a>
                </div>
              </div>
              <SignOutButton />
            </div>
          </div>
        </nav>

        {/* Seção Hero */}
        <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8">
            <div className="animate-fade-in-up">
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                Excelência Criativa
                <span className="block text-gray-300">Redefinida</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
                Criamos histórias visuais poderosas através de marketing, produção de vídeo, motion design e domínio das redes sociais.
              </p>
              <button className="floating-btn bg-white text-gray-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl">
                Vamos criar algo poderoso juntos
              </button>
            </div>
          </div>
          
          {/* Elementos Flutuantes */}
          <div className="absolute top-20 left-10 w-20 h-20 bg-gray-600/20 rounded-full floating-element"></div>
          <div className="absolute bottom-32 right-16 w-16 h-16 bg-gray-500/20 rounded-full floating-element-delayed"></div>
          <div className="absolute top-1/2 left-20 w-12 h-12 bg-gray-400/20 rounded-full floating-element-slow"></div>
        </section>

        {/* Seção Sobre */}
        <section id="sobre" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Sobre o HUB 54</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Somos uma potência criativa que transforma marcas através de storytelling inovador, 
                design de ponta e presença digital estratégica.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Nossa Visão</h3>
                <p className="text-gray-600 mb-6">
                  No HUB 54, acreditamos que toda marca tem uma história única esperando para ser contada. 
                  Combinamos criatividade com estratégia para entregar resultados excepcionais que ressoam com seu público.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-gray-800 rounded-full mr-3"></div>
                    <span className="text-gray-700">Mais de 10 Anos de Excelência Criativa</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-gray-800 rounded-full mr-3"></div>
                    <span className="text-gray-700">Mais de 500 Projetos Bem-Sucedidos</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-gray-800 rounded-full mr-3"></div>
                    <span className="text-gray-700">Equipe Premiada</span>
                  </div>
                </div>
              </div>
              <div className="bg-gray-100 h-96 rounded-lg flex items-center justify-center">
                <span className="text-gray-500 text-lg">Foto da Equipe Criativa</span>
              </div>
            </div>
          </div>
        </section>

        {/* Seção Serviços */}
        <section id="servicos" className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Nossos Serviços</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Soluções criativas abrangentes personalizadas para elevar sua marca
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  title: "Estratégia de Marketing",
                  description: "Campanhas baseadas em dados que convertem e engajam seu público-alvo de forma eficaz.",
                  icon: "📊"
                },
                {
                  title: "Produção de Vídeo",
                  description: "Storytelling cinematográfico que captura atenção e gera conexões significativas.",
                  icon: "🎬"
                },
                {
                  title: "Motion Design",
                  description: "Animações dinâmicas que dão vida à sua marca com impacto visual impressionante.",
                  icon: "✨"
                },
                {
                  title: "Redes Sociais",
                  description: "Criação e gestão estratégica de conteúdo em todas as principais plataformas.",
                  icon: "📱"
                }
              ].map((service, index) => (
                <div key={index} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 floating-btn">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Carrossel do Portfólio */}
        <section id="portfolio" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Nosso Trabalho</h2>
              <p className="text-xl text-gray-600">Projetos entregues que causaram impacto</p>
            </div>
          </div>
          <InteractiveCarousel type="portfolio" />
        </section>

        {/* Carrossel de Depoimentos */}
        <section id="depoimentos" className="py-20 bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">O Que Dizem os Clientes</h2>
              <p className="text-xl text-gray-300">Depoimentos de parceiros satisfeitos</p>
            </div>
          </div>
          <InteractiveCarousel type="testimonials" />
        </section>

        {/* Carrossel de Marcas */}
        <section className="py-20 bg-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Parceiros de Confiança</h2>
              <p className="text-xl text-gray-600">Marcas que escolheram a excelência</p>
            </div>
          </div>
          <InteractiveCarousel type="brands" />
        </section>

        {/* Seção Contato */}
        <section id="contato" className="py-20 bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Vamos Criar Juntos</h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Pronto para transformar sua marca? Entre em contato e vamos discutir seu próximo projeto.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">Entre em Contato</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <span className="text-2xl mr-4">📧</span>
                    <span className="text-gray-300">ola@hub54.com</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-2xl mr-4">📞</span>
                    <span className="text-gray-300">+55 (11) 9999-9999</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-2xl mr-4">📍</span>
                    <span className="text-gray-300">Distrito Criativo, São Paulo - SP</span>
                  </div>
                </div>
              </div>
              <div>
                <form className="space-y-6">
                  <input
                    type="text"
                    placeholder="Seu Nome"
                    className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-gray-500 focus:outline-none"
                  />
                  <input
                    type="email"
                    placeholder="Seu E-mail"
                    className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-gray-500 focus:outline-none"
                  />
                  <textarea
                    placeholder="Conte-nos sobre seu projeto"
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-gray-500 focus:outline-none"
                  ></textarea>
                  <button className="floating-btn w-full bg-white text-gray-900 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300">
                    Enviar Mensagem
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Rodapé */}
        <footer className="bg-black py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h3 className="text-3xl font-bold text-white mb-4">HUB 54</h3>
              <p className="text-gray-400 mb-8">Excelência Criativa Redefinida</p>
              <div className="flex justify-center space-x-6">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Instagram</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">LinkedIn</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Behance</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Vimeo</a>
              </div>
              <div className="mt-8 pt-8 border-t border-gray-800">
                <p className="text-gray-500">© 2024 HUB 54. Todos os direitos reservados.</p>
              </div>
            </div>
          </div>
        </footer>

        {/* Botão Flutuante WhatsApp */}
        <div className="fixed bottom-6 right-6 z-50">
          <button className="whatsapp-btn bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
            </svg>
          </button>
        </div>

        <Toaster />
      </Authenticated>
    </div>
  );
}

// Componente Carrossel Interativo
function InteractiveCarousel({ type }: { type: 'portfolio' | 'testimonials' | 'brands' }) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setIsPaused(true);
    setStartX(e.pageX - (carouselRef.current?.offsetLeft || 0));
    setScrollLeft(carouselRef.current?.scrollLeft || 0);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
    setIsPaused(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setIsPaused(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - (carouselRef.current?.offsetLeft || 0);
    const walk = (x - startX) * 2;
    if (carouselRef.current) {
      carouselRef.current.scrollLeft = scrollLeft - walk;
    }
  };

  const getCarouselContent = () => {
    switch (type) {
      case 'portfolio':
        return [...Array(12)].map((_, index) => (
          <div key={index} className="carousel-item flex-shrink-0 w-80 mx-4">
            <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow duration-300">
              <span className="text-gray-500 text-lg font-medium">Projeto {index + 1}</span>
            </div>
            <h4 className="text-lg font-semibold text-gray-900 mt-4">Campanha Criativa {index + 1}</h4>
            <p className="text-gray-600">Projeto de storytelling de marca</p>
          </div>
        ));

      case 'testimonials':
        const testimonials = [
          { name: "Sarah Johnson", company: "Tech Inovações", quote: "O HUB 54 transformou completamente nossa identidade de marca. Trabalho excepcional!" },
          { name: "Michael Chen", company: "Ventures Globais", quote: "Sua visão criativa superou todas as nossas expectativas. Altamente recomendado!" },
          { name: "Emma Rodriguez", company: "Hub de Startups", quote: "Profissional, criativo e orientado a resultados. Parceria perfeita!" },
          { name: "David Kim", company: "Fashion Forward", quote: "A campanha de vídeo que criaram viralizou. Equipe incrível!" },
          { name: "Lisa Thompson", company: "Food & Co", quote: "Sua estratégia de redes sociais dobrou nossas taxas de engajamento." },
          { name: "Alex Morgan", company: "Sports Elite", quote: "Excelência criativa em sua forma mais pura. Eles entendem nossa visão perfeitamente." }
        ];
        return testimonials.map((testimonial, index) => (
          <div key={index} className="testimonial-item flex-shrink-0 w-96 mx-4">
            <div className="bg-gray-800 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <p className="text-gray-300 text-lg mb-6">"{testimonial.quote}"</p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gray-600 rounded-full mr-4"></div>
                <div>
                  <h4 className="text-white font-semibold">{testimonial.name}</h4>
                  <p className="text-gray-400">{testimonial.company}</p>
                </div>
              </div>
            </div>
          </div>
        ));

      case 'brands':
        const brands = [
          "TechCorp", "InnovateLab", "EstúdioCriativo", "FluxoDigital", "MestreDaMarca",
          "ArtesVisuais", "HubMídia", "DesignPro", "ReiDoConteúdo", "ImpulsoSocial",
          "VideoMax", "MotionWorks", "ForgeDaMarca", "VanguardaCriativa", "CraftDigital"
        ];
        return brands.map((brand, index) => (
          <div key={index} className="brand-item flex-shrink-0 w-48 mx-4">
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 flex items-center justify-center h-24">
              <span className="text-gray-700 font-semibold text-lg">{brand}</span>
            </div>
          </div>
        ));

      default:
        return null;
    }
  };

  return (
    <div className="overflow-hidden">
      <div
        ref={carouselRef}
        className={`flex cursor-grab active:cursor-grabbing ${
          !isPaused ? 'animate-scroll' : ''
        }`}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        style={{
          animationPlayState: isPaused ? 'paused' : 'running',
        }}
      >
        {getCarouselContent()}
        {getCarouselContent()} {/* Duplicar para loop contínuo */}
      </div>
    </div>
  );
}
