'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import OptionButton from '@/components/OptionButton';

// Declare gtag function for TypeScript
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
  }
}

export default function FunnelPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [timeLeft, setTimeLeft] = useState(24 * 60 * 60); // 24 horas em segundos
  const [animateProgress, setAnimateProgress] = useState(false);
  const [userInteracted, setUserInteracted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const feedbackVideo1Ref = useRef<HTMLVideoElement>(null);
  const feedbackVideo2Ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  // Intersection Observer para reproduzir vídeos quando aparecer na tela
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement;
          
          if (entry.isIntersecting && userInteracted) {
            // Pausar todos os outros vídeos antes de reproduzir este
            const allVideos = [videoRef.current, feedbackVideo1Ref.current, feedbackVideo2Ref.current];
            allVideos.forEach(v => {
              if (v && v !== video) {
                v.pause();
              }
            });
            
            // Reproduzir o vídeo atual
            video.play().catch(() => {
              // Se falhar, tenta com muted primeiro
              video.muted = true;
              video.play();
            });
          } else {
            video.pause();
          }
        });
      },
      {
        threshold: 0.5, // Reproduz quando 50% do vídeo estiver visível
        rootMargin: '0px 0px -10% 0px'
      }
    );

    // Observar todos os vídeos
    const videos = [videoRef.current, feedbackVideo1Ref.current, feedbackVideo2Ref.current];
    videos.forEach(video => {
      if (video) {
        observer.observe(video);
      }
    });

    return () => {
      videos.forEach(video => {
        if (video) {
          observer.unobserve(video);
        }
      });
    };
  }, [currentStep, userInteracted]);

  // Detectar interação do usuário
  useEffect(() => {
    const handleUserInteraction = () => {
      setUserInteracted(true);
    };

    document.addEventListener('click', handleUserInteraction);
    document.addEventListener('touchstart', handleUserInteraction);

    return () => {
      document.removeEventListener('click', handleUserInteraction);
      document.removeEventListener('touchstart', handleUserInteraction);
    };
  }, []);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const steps = [
    {
      id: 'main-offer',
      title: 'Gostaria de faturar mais de R$ 2.000 por dia, trabalhando apenas 2 horas?',
      subtitle: 'Chegou a hora de entender como fiz mais de 30 mil reais aplicando PRÓTESES CAPILARES.',
      ctaText: 'Toque no botão abaixo para começar...',
      buttonText: 'Começar',
      progress: 33
    },
    {
      id: 'question',
      title: 'Como você se sente hoje ? 👇',
      options: [
        { text: 'trabalhando muito e sem tempo e pouco dinheiro', value: 'overworked' },
        { text: 'Não tenho muitos clientes, ganho pouco e gostaria de investir pouco', value: 'few_clients' },
        { text: 'Eu quero aprender até o final do ano', value: 'want_to_learn' }
      ],
      progress: 50
    },
    {
      id: 'prosthesis-question',
      title: 'Conhece o trabalho de Prótese Capilar?',
      options: [
        { text: 'Sim, e quero aprender as suas técnicas', value: 'knows_and_wants' },
        { text: 'Não, sempre tive preconceito', value: 'prejudiced' }
      ],
      progress: 60
    },
    {
      id: 'presentation',
      title: 'Prazer, sou Lucas Vinicius...',
      subtitle: '',
      description: 'Barbeiro a mais de 6 anos, ajudando pessoas a realizarem o sonho de trabalhar com Prótese capilar com mais de 500 alunos ativos',
      message: 'E tenho certeza de quando você investir nesse curso on-line, a primeira coisa que você vai dizer é " Porque eu não fiz isso antes". Então se você sente que a prótese é pra você, invista.',
      earnings: 'Que em uma aplicação você pode ganhar por volta de 800 a 1000 só de lucro.',
      location: 'Independente se você tem uma barbearia de bairro ou centro.',
      buttonText: 'continuar',
      progress: 80
    },
    {
      id: 'master-course',
      title: 'Conheça o:',
      subtitle: 'Prótese Capilar Master',
      benefits: [
        'Vídeo aulas Gravadas',
        'Acesso Vitalício',
        'Certificado Digital',
        'Apostila Completa',
        'Meus Fornecedores',
        'Live mensal',
        'Grupo de Networking'
      ],
      buttonText: 'Continuar',
      progress: 90
    },
    {
      id: 'offer',
      title: 'OFERTA PARA OS PRÓXIMOS 10 ALUNOS',
      subtitle: 'De R$ 797,90 POR 12x de R$15,20 Ou R$ 147,00 à vista',
      originalPrice: 'R$ 797,90',
      newPrice: '12x de R$15,20',
      priceVista: 'R$ 147,00 à vista',
      buttonText: 'GARANTIR DESCONTO AGORA',
      testimonial: {
        name: 'micael__ferr...',
        time: '21:49',
        messages: [
          'Bom dia Dany acabei de fechar a primeira prótese com um cliente! Já vou fazer o pedido 👋👋',
          'Eu assim imaginava que um dia eu ia cobrar essa quantia no caso eu cobrei dele eh mil e setecentos reais na prótese e a gente ainda vai gravar um vídeo pra divulgar né ah o trabalho mas eu nunca eu pensava assim que eu ia cobrar esse valor num procedimento mas não pensava que ia ser tão rápido né? E quando eu comecei...'
        ]
      },
      progress: 100
    }
  ];

  // Função para rastrear eventos do Google Analytics
  const trackEvent = (eventName: string, parameters?: any) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', eventName, parameters);
    }
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      
      // Rastrear mudança de step
      trackEvent('visualizacao_etapa', {
        numero_etapa: nextStep + 1,
        nome_etapa: steps[nextStep]?.id || 'unknown'
      });
      
      // Scroll para o topo da página com delay para garantir que o step mudou
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
      // Ativar animação quando chegar na última etapa
      if (nextStep === 5) {
        setTimeout(() => setAnimateProgress(true), 500);
      }
    }
  };

  const handleOptionSelect = (value: string) => {
    console.log('Selected:', value);
    
    // Rastrear seleção de opção
    trackEvent('opcao_selecionada', {
      valor_opcao: value,
      numero_etapa: currentStep + 1,
      nome_etapa: steps[currentStep]?.id || 'unknown'
    });
    
    handleNext();
  };

  const currentStepData = steps[currentStep];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-700 z-50">
        <div
          className="h-full bg-yellow-400 transition-all duration-500 ease-out"
          style={{ width: `${currentStepData.progress}%` }}
        />
      </div>

      {/* Main Content */}
      <div className="flex flex-col items-center justify-center min-h-screen pt-20">
        <div className="text-center space-y-8 max-w-4xl mx-auto px-4">

          {/* Step 1: Main Offer */}
          {currentStep === 0 && (
            <>
              <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold text-white leading-tight mb-3">
                VOCÊ ESTÁ PRONTO PARA TRANSFORMAR SUA CARREIRA E ALCANÇAR A{' '}
                <span className="text-yellow-400">LIBERDADE FINANCEIRA?</span>
              </h1>

              <p className="text-xl md:text-2xl text-white leading-relaxed">
                Estou aqui para compartilhar como consegui faturar mais de{' '}
                <span className="text-yellow-400 font-bold">R$30.000 aplicando próteses capilares!</span>{' '}
                Temos mais de{' '}
                <span className="text-yellow-400 font-bold">500 alunos</span>{' '}
                alcançaram sucesso com nossos métodos.
              </p>

              <p className="text-lg text-white">
                Toque no botão abaixo para começar
              </p>

              <button
                onClick={handleNext}
                className="relative w-full mt-6 md:mt-8 h-12 md:h-14 lg:h-16
             bg-yellow-400 
             rounded-xl 
             font-semibold text-gray-900
             text-base md:text-lg lg:text-xl
             px-4 md:px-6 py-3
             shadow-[0_6px_0_0_#b58900] md:shadow-[0_8px_0_0_#b58900]
             hover:translate-y-1 hover:shadow-[0_4px_0_0_#b58900] md:hover:shadow-[0_6px_0_0_#b58900] 
             active:translate-y-2 active:shadow-[0_2px_0_0_#b58900] md:active:shadow-[0_4px_0_0_#b58900]
             transition-all duration-150"
              >
                Começar
              </button>

            </>
          )}

          {/* Step 2: Question */}
          {currentStep === 1 && (
            <>
              {/* Logo */}
              <div className="flex justify-center items-center -mt-28 mb-8">
                <Image
                  src="/img/logo.png"
                  alt="Logo"
                  width={520}
                  height={520}
                  className="h-40 w-auto object-contain"
                  priority
                />
              </div>

              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight mb-6 md:mb-8">
                Como você se sente hoje ?
              </h1>

              <div className="space-y-3 md:space-y-4 max-w-2xl mx-auto">
                {currentStepData.options?.map((option, index) => (
                  <OptionButton
                    key={index}
                    text={option.text}
                    onClick={() => handleOptionSelect(option.value)}
                    index={index}
                  />
                ))}
              </div>
            </>
          )}

          {/* Step 3: Prosthesis Question */}
          {currentStep === 2 && (
            <>

             {/* Logo */}
             <div className="flex justify-center items-center -mt-28 mb-8">
                <Image
                  src="/img/logo.png"
                  alt="Logo"
                  width={520}
                  height={520}
                  className="h-40 w-auto object-contain"
                  priority
                />
              </div>
              
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight mb-6 md:mb-8">
                Conhece o trabalho de Prótese Capilar?
              </h1>

              <div className="space-y-3 md:space-y-4 max-w-2xl mx-auto">
                {currentStepData.options?.map((option, index) => (
                  <OptionButton
                    key={index}
                    text={option.text}
                    onClick={() => handleOptionSelect(option.value)}
                    index={index}
                  />
                ))}
              </div>
            </>
          )}

          {/* Step 4: Presentation */}
          {currentStep === 3 && (
            <>
              {/* Profile Image */}
              <div className="mb-8 flex justify-center">
                <div className="max-w-md rounded-lg overflow-hidden mt-14">
                  <Image
                    src="/img/instagram.jpeg"
                    alt="Lucas Vinicius - Barbeiro especialista em próteses capilares"
                    width={400}
                    height={300}
                    className="w-full h-auto object-cover rounded-lg mx-auto"
                    priority
                  />
                </div>
              </div>

              <h1 className="mt-10 text-xl md:text-3xl lg:text-4xl font-bold text-yellow-400 md:mb-6">
                {currentStepData.title}
              </h1>

              <div className="space-y-4 md:space-y-6 text-left max-w-3xl mx-auto">
                <p className="text-lg md:text-xl text-white">
                  <span className="font-bold">{currentStepData.subtitle}</span>
                </p>

                <p className="text-base md:text-lg text-white leading-relaxed">
                  {currentStepData.description}
                </p>

                <p className="text-base md:text-lg text-white leading-relaxed">
                  {currentStepData.message}
                </p>

                <p className="text-base md:text-lg text-yellow-400 font-bold">
                  {currentStepData.earnings}
                </p>

                <p className="text-base md:text-lg text-white">
                  {currentStepData.location}
                </p>
              </div>

              <button
                onClick={handleNext}
                className="relative w-full mt-6 md:mt-8 mb-28  md:mb-12 h-12 md:h-14 lg:h-16
                bg-yellow-400 
                rounded-xl 
                font-semibold text-gray-900
                text-base md:text-lg lg:text-xl
                px-4 md:px-6 py-3
                shadow-[0_6px_0_0_#b58900] md:shadow-[0_8px_0_0_#b58900]
                hover:translate-y-1 hover:shadow-[0_4px_0_0_#b58900] md:hover:shadow-[0_6px_0_0_#b58900] 
                active:translate-y-2 active:shadow-[0_2px_0_0_#b58900] md:active:shadow-[0_4px_0_0_#b58900]
                transition-all duration-150"
              >
                {currentStepData.buttonText}
              </button>
            </>
          )}

          {/* Step 5: Master Course */}
          {currentStep === 4 && (
            <>
              {/* Main Title */}


              {/* Video Section */}
              <div className="mb-8 mt-10 flex justify-center">
                <div className="w-full max-w-sm md:max-w-md">
                  <video
                    className="w-full h-auto rounded-lg shadow-lg"
                    autoPlay
                    loop
                    playsInline
                    controls
                    poster="/img/instagram.jpeg"
                  >
                    <source src="/video/apresentacao.mp4" type="video/mp4" />
                    Seu navegador não suporta o elemento de vídeo.
                  </video>
                </div>
              </div>

              <h1 className="mt-10 text-3xl md:text-3xl lg:text-4xl font-bold text-yellow-400 leading-tight mb-8">
                {currentStepData.title}
              </h1>

              {/* Course Description */}
              <div className="space-y-4 md:space-y-6 text-left max-w-3xl mx-auto mb-8">
                <p className="text-lg md:text-xl text-white leading-relaxed">
                  O <span className="text-yellow-400 font-bold">{currentStepData.subtitle}</span> é um método de aplicação de próteses capilares que te fará ter ganhos altos sem trabalhar cansativamente.
                </p>

                <p className="text-base md:text-lg text-white leading-relaxed">
                  <span className="text-yellow-400 font-bold">Pare de lotar sua agenda</span> e não conseguir usufruir por não ter tempo.
                </p>
              </div>

              {/* Benefits Section */}
              <div className="mb-8">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-6 text-left">
                  Quais benefícios vou ter?
                </h3>

                <div className="space-y-3 max-w-2xl mx-auto">
                  {currentStepData.benefits?.map((benefit, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <span className="text-green-500 text-lg mt-1">✓</span>
                      <p className="text-white text-sm md:text-base">
                        {benefit}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Additional Info */}
              <div className="mb-8">
                <p className="text-base md:text-lg text-white leading-relaxed text-left max-w-3xl mx-auto">
                  Mostro <span className="text-yellow-400 font-bold">na prática</span> tudo que faço para aplicar e vender este serviço.
                  Entenda como eu faço para não estar presa ao operacional e <span className="text-yellow-400 font-bold">conseguir faturar mais</span>.
                </p>
              </div>

              {/* Trust Badge */}
              <div className="mb-8 text-center">
                <p className="text-white text-lg md:text-xl">
                  Site 100% confiável <span className="text-green-500 text-2xl">🔒</span>
                </p>
              </div>

              <button
                onClick={handleNext}
                className="relative mb-28 w-full mt-6 md:mt-8 h-12 md:h-14 lg:h-16
                bg-yellow-400 
                rounded-xl 
                font-semibold text-gray-900
                text-base md:text-lg lg:text-xl
                px-4 md:px-6 py-3
                shadow-[0_6px_0_0_#b58900] md:shadow-[0_8px_0_0_#b58900]
                hover:translate-y-1 hover:shadow-[0_4px_0_0_#b58900] md:hover:shadow-[0_6px_0_0_#b58900] 
                active:translate-y-2 active:shadow-[0_2px_0_0_#b58900] md:active:shadow-[0_4px_0_0_#b58900]
                transition-all duration-150"
              >
                {currentStepData.buttonText}
              </button>
            </>
          )}

          {/* Step 6: Complete Offer */}
          {currentStep === 5 && (
            <>
              {/* Logo */}
              <div className="flex justify-center items-center mt-20 mb-8">
                <Image
                  src="/img/logo.png"
                  alt="Logo"
                  width={520}
                  height={520}
                  className="h-40 w-auto object-contain"
                  priority
                />
              </div>

              {/* Progress Section */}
              <div className="my-12">
                <h2 className="text-3xl md:text-2xl font-bold text-white mb-8 text-center">
                  Você está prontoooo...
                </h2>

                <p className="text-base md:text-lg text-white mb-6 text-center leading-snug">
                  Baseado em todas as suas respostas está mais que claro: chegou o momento de se tornar um{' '}
                  <span className="text-yellow-400 font-bold">Profissional de Alta Performance com Próteses Capilares</span>.
                </p>

                <div className="p-6 mb-8 text-center">
                  <h3 className="text-2xl font-bold md:text-2xl text-white leading-relaxed">

                    Seu Objetivo:
                  </h3>
                  <p className="text-base md:text-lg text-white leading-snug">
                    Em apenas <span className="text-yellow-400 font-bold">1 atendimento</span> tirar todo o valor investido e
                    através deste método <span className="text-yellow-400 font-bold">realizar seus maiores desejos</span>.
                  </p>
                </div>

                {/* Progress Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  <div className="border border-gray-800 rounded-lg p-4 text-center">
                    <div className="mb-4">
                      <div className="w-12 h-20 bg-gray-700 rounded mx-auto relative overflow-hidden">
                        <div
                          className="absolute bottom-0 left-0 right-0 bg-red-500 rounded-b transition-all duration-1000 ease-out"
                          style={{
                            height: animateProgress ? '11%' : '0%',
                            transitionDelay: '0ms'
                          }}
                        />
                      </div>
                      <div className="text-lg font-bold text-white mt-2">11%</div>
                    </div>
                    <h4 className="text-yellow-400 font-bold text-sm mb-1">Hoje...</h4>
                    <p className="text-gray-300 text-xs">Você está aqui...</p>
                  </div>

                  <div className="border border-gray-800 rounded-lg p-4 text-center">
                    <div className="mb-4">
                      <div className="w-12 h-20 bg-gray-700 rounded mx-auto relative overflow-hidden">
                        <div
                          className="absolute bottom-0 left-0 right-0 bg-orange-500 rounded-b transition-all duration-1000 ease-out"
                          style={{
                            height: animateProgress ? '37%' : '0%',
                            transitionDelay: '300ms'
                          }}
                        />
                      </div>
                      <div className="text-lg font-bold text-white mt-2">37%</div>
                    </div>
                    <h4 className="text-white font-bold text-sm mb-1">1 mês</h4>
                    <p className="text-gray-300 text-xs">Vídeos+Aplicação +Postagens</p>
                  </div>

                  <div className="border border-gray-800 rounded-lg p-4 text-center">
                    <div className="mb-4">
                      <div className="w-12 h-20 bg-gray-700 rounded mx-auto relative overflow-hidden">
                        <div
                          className="absolute bottom-0 left-0 right-0 bg-yellow-400 rounded-b transition-all duration-1000 ease-out"
                          style={{
                            height: animateProgress ? '67%' : '0%',
                            transitionDelay: '600ms'
                          }}
                        />
                      </div>
                      <div className="text-lg font-bold text-white mt-2">67%</div>
                    </div>
                    <h4 className="text-yellow-400 font-bold text-sm mb-1">2 meses</h4>
                    <p className="text-gray-300 text-xs">Vídeos engajados 3x mais visualizações</p>
                  </div>

                  <div className="border border-gray-800 rounded-lg p-4 text-center">
                    <div className="mb-4">
                      <div className="w-12 h-20 bg-gray-700 rounded mx-auto relative overflow-hidden">
                        <div
                          className="absolute bottom-0 left-0 right-0 bg-green-500 rounded-b transition-all duration-1000 ease-out"
                          style={{
                            height: animateProgress ? '100%' : '0%',
                            transitionDelay: '900ms'
                          }}
                        />
                      </div>
                      <div className="text-lg font-bold text-white mt-2">100%</div>
                    </div>
                    <h4 className="text-yellow-400 font-bold text-sm mb-1">3 meses</h4>
                    <p className="text-gray-300 text-xs">5x mais visualizações + Clientes novos</p>
                  </div>
                </div>
              </div>

              {/* Demonstration Section */}
              <div className="mb-8 mt-10">
                <p className="text-base md:text-lg text-white leading-relaxed text-left max-w-3xl mx-auto mb-6">
                  Mostro <span className="text-yellow-400 font-bold">na prática</span> tudo que faço para aplicar e vender este serviço.
                  Entenda como eu faço para não estar preso ao operacional e <span className="text-yellow-400 font-bold">conseguir faturar mais</span>.
                </p>

                 {/* Demonstration Video */}
                 <div className="flex justify-center">
                   <div className="w-full max-w-sm md:max-w-md">
                     <video
                       ref={videoRef}
                       className="w-full h-auto rounded-lg shadow-lg"
                       loop
                       playsInline
                       controls
                       poster="/img/instagram.jpeg"
                     >
                       <source src="/video/demonstracao.MP4" type="video/mp4" />
                       Seu navegador não suporta o elemento de vídeo.
                     </video>
                   </div>
                 </div>
              </div>

             



              {/* Benefits */}
              <div className="mb-8">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-6 text-center">
                  Quais benefícios vou ter?
                </h3>

                <div className="space-y-3">
                  {[
                    'As aulas adicionadas a plataforma durante o ano, você não paga nada a mais.',
                    'Atualização de aulas com novas tendências.',
                    'Estratégias para vender.',
                    'Fornecedor mais barato do brasil, com cabelo humano.',
                    '7 dias de garantia se você achar que o conteúdo é só mais uma balela.'
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <span className="text-green-500 text-lg mt-1">✓</span>
                      <p className="text-white text-sm md:text-base">
                        { benefit.includes('aulas adicionadas') ? (
                          <>As <span className="text-yellow-400 font-bold">aulas adicionadas</span> a plataforma durante o ano, você <span className="text-yellow-400 font-bold">não paga nada a mais</span>.</>
                        ) : benefit.includes('novas tendências') ? (
                          <>Atualização de aulas com <span className="text-yellow-400 font-bold">novas tendências</span>.</>
                        ) : benefit.includes('mais barato') ? (
                          <><span className="text-yellow-400 font-bold">Fornecedor mais barato do brasil</span>, com cabelo humano.</>
                        ) : benefit.includes('7 dias') ? (
                          <><span className="text-yellow-400 font-bold">7 dias de garantia</span> se você achar que o conteúdo é só mais uma balela.</>
                        ) : (
                          benefit
                        )}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Final Offer */}
              <div className="bg-gray-800 rounded-lg p-6 mb-8">
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white text-center mb-4">
                  <span className="text-green-400">{currentStepData.title}</span>
                </h2>

                <div className="text-center mb-6">
                  <div className="text-red-500 text-xl md:text-2xl line-through mb-2">{currentStepData.originalPrice}</div>
                  <div className="text-white text-lg mb-2">POR</div>
                  <div className="text-green-500 text-3xl md:text-4xl font-bold mb-2">{currentStepData.newPrice}</div>
                  <div className="text-green-500 text-xl md:text-2xl font-bold mb-4">
                    Ou <span className="text-green-400">{currentStepData.priceVista}</span>
                  </div>
                  <p className="text-white text-sm md:text-base">
                    clica no link e aproveite o desconto
                  </p>
                </div>

                <button 
                  onClick={() => {
                    trackEvent('clique_botao_compra', {
                      texto_botao: currentStepData.buttonText,
                      etapa: 'oferta_final'
                    });
                    window.open('https://pay.kiwify.com.br/yPq3goS', '_blank');
                  }}
                  className="relative w-full h-12 md:h-14 lg:h-16 bg-green-500 hover:bg-green-400 text-white font-bold text-base md:text-lg lg:text-xl px-4 md:px-6 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg mb-4"
                >
                  {currentStepData.buttonText}
                </button>
              </div>

              {/* Testimonials */}
              <div className="mb-8">
                <h2 className="text-lg md:text-xl lg:text-2xl font-bold text-white mb-6 text-center">
                Dê uma olhada no <span className="text-yellow-400 font-bold">Feedback</span> que tive:
                </h2>

                 {/* Feedback Section */}
              <div className="mb-8">
                <h3 className="text-lg md:text-2xl font-normal text-white mb-4 text-center">
                  Você conhece esse barbeiro ?💈
                </h3>
                
               

                {/* Feedback Videos */}
                <div className=" grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
                  <div className="flex justify-center">
                    <div className="w-full max-w-sm">
                      <video
                        ref={feedbackVideo1Ref}
                        className="w-full h-auto rounded-lg shadow-lg"
                        loop
                        playsInline
                        controls
                        poster="/img/instagram.jpeg"
                      >
                        <source src="/video/feedback1.mp4" type="video/mp4" />
                        Seu navegador não suporta o elemento de vídeo.
                      </video>
                    </div>
                  </div>
                  
                  <div className="flex justify-center">
                    <div className="w-full max-w-sm">
                      <video
                        ref={feedbackVideo2Ref}
                        className="w-full h-auto rounded-lg shadow-lg"
                        loop
                        playsInline
                        controls
                        poster="/img/instagram.jpeg"
                      >
                        <source src="/video/feedback2.mp4" type="video/mp4" />
                        Seu navegador não suporta o elemento de vídeo.
                      </video>
                    </div>
                  </div>
                </div>
              </div>     

              
              </div>

              {/* Alternative Options */}
              <div className="text-center">
                <h3 className="text-lg md:text-xl font-bold text-white mb-4">
                  Ainda não tem certeza?
                </h3>
                <button 
                  onClick={() => {
                    trackEvent('clique_botao_whatsapp', {
                      texto_botao: 'Fale comigo no whatsapp',
                      etapa: 'oferta_final'
                    });
                    window.open('https://wa.me/5521985114390', '_blank');
                  }}
                  className="w-full mb-28 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold py-3 px-6 rounded-lg text-base md:text-lg transition-all duration-300"
                >
                  Fale comigo no whatsapp
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}