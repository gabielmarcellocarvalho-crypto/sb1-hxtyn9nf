import React, { useState, useEffect } from 'react';
import { Shield, Users, Clock, Star, CheckCircle, ArrowRight, AlertTriangle, Crown, Target, DollarSign, TrendingUp, Lock } from 'lucide-react';

function App() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 47,
    seconds: 35
  });

  const [remainingSpots, setRemainingSpots] = useState(47);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const benefits = [
    "Independência financeira total - trabalhe de casa",
    "Acesso exclusivo a fornecedores secretos da China",
    "Redução de até 80% nos custos dos produtos",
    "Renda extra de R$3.000 a R$15.000 mensais",
    "Sem necessidade de recrutar ou colocar ninguém",
    "Método 100% digital e automatizado",
    "Proteção contra inflação e crise econômica",
    "Escala seu negócio sem limite de crescimento",
    "Aprenda mesmo sendo iniciante total"
  ];

  const modules = [
    "Módulo 1: Mentalidade do Importador de Sucesso",
    "Módulo 2: Como Encontrar Produtos Vencedores",
    "Módulo 3: Fornecedores Secretos e Negociação",
    "Módulo 4: Importação Passo a Passo (Zero Burocracia)",
    "Módulo 5: Precificação e Margem de Lucro",
    "Módulo 6: Vendas Online que Convertem",
    "Módulo 7: Logística e Entrega Automatizada",
    "Módulo 8: Escalando para 6 Figuras"
  ];

  const testimonials = [
    {
      name: "Carlos Silva",
      result: "R$ 8.500 no primeiro mês",
      text: "Nunca pensei que conseguiria ganhar tanto dinheiro importando. O método é realmente simples e funciona!",
      location: "São Paulo - SP"
    },
    {
      name: "Marina Santos",
      result: "R$ 12.000 mensais",
      text: "Saí do zero e hoje tenho minha independência financeira. Melhor investimento que já fiz na vida!",
      location: "Rio de Janeiro - RJ"
    },
    {
      name: "Roberto Costa",
      result: "R$ 15.000 no 3º mês",
      text: "Consegui substituir meu salário e ainda sobra tempo para a família. Recomendo 100%!",
      location: "Belo Horizonte - MG"
    }
  ];

  const faqs = [
    {
      question: "Preciso ter experiência prévia?",
      answer: "Não! O curso foi desenvolvido para iniciantes totais. Ensinamos tudo do zero, passo a passo."
    },
    {
      question: "Quanto tempo leva para ver resultados?",
      answer: "A maioria dos alunos obtém seus primeiros resultados entre 15 a 30 dias seguindo o método."
    },
    {
      question: "Preciso de muito dinheiro para começar?",
      answer: "Não! Você pode começar com apenas R$ 500 a R$ 1.000. Ensinamos como começar pequeno e escalar."
    },
    {
      question: "Tem suporte se eu tiver dúvidas?",
      answer: "Sim! Você terá acesso ao nosso suporte exclusivo por WhatsApp e grupo VIP de alunos."
    },
    {
      question: "E se eu não gostar do curso?",
      answer: "Oferecemos garantia incondicional de 7 dias. Se não ficar satisfeito, devolvemos 100% do seu dinheiro."
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Alert Bar */}
      <div className="bg-red-600 text-white py-2 px-4 text-center text-sm font-bold animate-pulse">
        🔥 ÚLTIMAS {remainingSpots} VAGAS DISPONÍVEIS - OFERTA ENCERRA EM: {timeLeft.hours}h:{timeLeft.minutes}m:{timeLeft.seconds}s
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-black to-gray-900 py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8">
            <span className="bg-yellow-400 text-black px-4 py-2 rounded-full text-sm font-bold">
              🎯 MÉTODO EXCLUSIVO 2025
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
            <span className="text-yellow-400">LIBERDADE FINANCEIRA</span><br />
            <span className="text-white">Com Importação</span><br />
            <span className="text-red-500">SEM RECRUTAR NINGUÉM!</span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-4xl mx-auto">
            Descubra o método secreto que está gerando <span className="text-yellow-400 font-bold">R$ 3.000 a R$ 15.000 por mês</span> para pessoas comuns, 
            sem precisar colocar, recrutar ou depender de ninguém!
          </p>

          <div className="bg-gray-800 rounded-2xl p-8 mb-8 border-2 border-yellow-400">
            <div className="flex items-center justify-center mb-4">
              <span className="text-red-500 text-3xl font-black line-through mr-4">R$ 297,00</span>
              <span className="text-yellow-400 text-5xl font-black">R$ 29,99</span>
            </div>
            <p className="text-gray-300 mb-6">Por tempo limitado - Apenas hoje!</p>
            
            <a href="#oferta-especial" className="bg-yellow-400 hover:bg-yellow-500 text-black text-xl md:text-2xl font-black py-4 px-8 rounded-xl transform hover:scale-105 transition-all duration-300 shadow-2xl w-full md:w-auto inline-block text-center">
              👉 QUERO GARANTIR MINHA VAGA POR R$ 29,99
            </a>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-green-400" />
              <span>Compra 100% Segura</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-500" />
              <span>+15.847 Alunos</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-400" />
              <span>4.9/5 Avaliação</span>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Banner */}
      <section className="bg-yellow-400 text-black py-4">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-8 text-center">
            <div className="flex items-center gap-2">
              <Crown className="w-6 h-6" />
              <span className="font-bold">+15.847 ALUNOS ATIVOS</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-blue-500" />
              <span className="font-bold">R$ 2.8 MILHÕES FATURADOS</span>
            </div>
            <div className="flex items-center gap-2">
              <Target className="w-6 h-6" />
              <span className="font-bold">97% DE SATISFAÇÃO</span>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              POR QUE ESTE CURSO VAI <span className="text-yellow-400">TRANSFORMAR SUA VIDA?</span>
            </h2>
            <p className="text-xl text-gray-300">Chega de depender de terceiros ou esquemas duvidosos!</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-black border border-yellow-400 rounded-xl p-6 hover:transform hover:scale-105 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-8 h-8 text-green-400 flex-shrink-0 mt-1" />
                  <p className="text-white font-semibold">{benefit}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <div className="bg-red-600 text-white py-4 px-8 rounded-2xl inline-block">
              <p className="text-2xl font-black">⚠️ SEM MLM, SEM PIRÂMIDE, SEM RECRUTAR NINGUÉM!</p>
              <p className="text-lg">Você trabalha sozinho(a) e fica com 100% dos lucros</p>
            </div>
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section className="py-16 px-4 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              O QUE VOCÊ VAI <span className="text-yellow-400">APRENDER</span>
            </h2>
            <p className="text-xl text-gray-300">Conteúdo prático e direto ao ponto</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {modules.map((module, index) => (
              <div key={index} className="bg-gray-800 border-l-4 border-yellow-400 p-6 rounded-r-xl">
                <div className="flex items-center gap-4">
                  <div className="bg-yellow-400 text-black w-10 h-10 rounded-full flex items-center justify-center font-black">
                    {index + 1}
                  </div>
                  <p className="text-white font-semibold">{module}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Authority Section */}
      <section className="py-16 px-4 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-8">
            QUEM É O <span className="text-yellow-400">INSTRUTOR</span>
          </h2>
          
          <div className="bg-black rounded-2xl p-8 border-2 border-yellow-400">
            <div className="w-32 h-32 bg-gray-700 rounded-full mx-auto mb-6 flex items-center justify-center">
              <Crown className="w-16 h-16 text-yellow-400" />
            </div>
            
            <h3 className="text-2xl font-black mb-4 text-yellow-400">RAFAEL IMPORTADOR</h3>
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              Mais de 8 anos importando da China e Ásia. Já movimentou mais de R$ 50 milhões em importações. 
              Fundador de 3 empresas de importação. Especialista em encontrar produtos vencedores e fornecedores de confiança.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div className="bg-gray-800 p-4 rounded-xl">
                <p className="text-2xl font-black text-yellow-400">R$ 50Mi+</p>
                <p className="text-sm text-gray-400">Movimentados</p>
              </div>
              <div className="bg-gray-800 p-4 rounded-xl">
                <p className="text-2xl font-black text-yellow-400">15,847</p>
                <p className="text-sm text-gray-400">Alunos Formados</p>
              </div>
              <div className="bg-gray-800 p-4 rounded-xl">
                <p className="text-2xl font-black text-yellow-400">8 Anos</p>
                <p className="text-sm text-gray-400">de Experiência</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              O QUE NOSSOS <span className="text-yellow-400">ALUNOS DIZEM</span>
            </h2>
            <p className="text-xl text-gray-300">Resultados reais de pessoas reais</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-900 border-2 border-yellow-400 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  {[1,2,3,4,5].map((star) => (
                    <Star key={star} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-white mb-4 italic">"{testimonial.text}"</p>
                
                <div className="bg-green-600 text-white py-2 px-4 rounded-lg mb-4 text-center">
                  <p className="font-black">{testimonial.result}</p>
                </div>
                
                <div className="text-center">
                  <p className="text-yellow-400 font-bold">{testimonial.name}</p>
                  <p className="text-gray-400 text-sm">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offer */}
      <section id="oferta-especial" className="py-16 px-4 bg-gradient-to-r from-red-600 to-yellow-400">
        <div className="max-w-4xl mx-auto text-center text-black">
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            🔥 OFERTA ESPECIAL POR TEMPO LIMITADO! 🔥
          </h2>
          
          <div className="bg-white rounded-2xl p-8 mb-8">
            <div className="text-center mb-6">
              <p className="text-gray-600 text-lg mb-2">De</p>
              <p className="text-red-600 text-4xl font-black line-through mb-4">R$ 297,00</p>
              <p className="text-gray-600 text-lg mb-2">Por apenas</p>
              <p className="text-green-600 text-6xl font-black mb-4">R$ 29,99</p>
              <p className="text-red-600 text-xl font-bold">90% DE DESCONTO!</p>
            </div>
            
            <div className="bg-yellow-100 border-2 border-yellow-400 rounded-xl p-6 mb-6">
              <div className="flex items-center justify-center gap-4 mb-4">
                <AlertTriangle className="w-8 h-8 text-red-600" />
                <p className="text-xl font-black text-red-600">ATENÇÃO: APENAS {remainingSpots} VAGAS RESTANTES!</p>
              </div>
              <p className="text-gray-700">Esta oferta é válida apenas para os próximos:</p>
              <div className="flex justify-center gap-4 mt-4 text-2xl font-black text-red-600">
                <div className="bg-black text-white px-4 py-2 rounded">{timeLeft.hours}h</div>
                <div className="bg-black text-white px-4 py-2 rounded">{timeLeft.minutes}m</div>
                <div className="bg-black text-white px-4 py-2 rounded">{timeLeft.seconds}s</div>
              </div>
            </div>

            <a href="https://pay.kirvano.com/8ad5464c-9e57-4be3-97fa-21f8b322335f" target="_blank" rel="noopener noreferrer" className="bg-green-600 hover:bg-green-700 text-white text-2xl font-black py-4 px-8 rounded-xl transform hover:scale-105 transition-all duration-300 shadow-2xl w-full inline-block text-center">
              👉 SIM! QUERO GARANTIR POR R$ 29,99 AGORA!
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-4 text-black">
            <div className="bg-white bg-opacity-90 p-4 rounded-xl">
              <Shield className="w-8 h-8 mx-auto mb-2 text-green-600" />
              <p className="font-bold">Garantia 7 Dias</p>
            </div>
            <div className="bg-white bg-opacity-90 p-4 rounded-xl">
              <Clock className="w-8 h-8 mx-auto mb-2 text-blue-500" />
              <p className="font-bold">Acesso Vitalício</p>
            </div>
            <div className="bg-white bg-opacity-90 p-4 rounded-xl">
              <Lock className="w-8 h-8 mx-auto mb-2 text-blue-600" />
              <p className="font-bold">Área de Membros</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              PERGUNTAS <span className="text-yellow-400">FREQUENTES</span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-black border border-gray-700 rounded-xl p-6">
                <h3 className="text-xl font-bold text-yellow-400 mb-3">{faq.question}</h3>
                <p className="text-gray-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-4 bg-black">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-black mb-6">
            NÃO PERCA ESTA <span className="text-red-500">OPORTUNIDADE ÚNICA!</span>
          </h2>
          
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Milhares de pessoas já estão lucrando com importação. Você pode ser a próxima!
          </p>

          <div className="bg-gradient-to-r from-yellow-400 to-red-500 rounded-2xl p-8 mb-8">
            <div className="text-black text-center">
              <p className="text-2xl font-black mb-4">⏰ ÚLTIMAS HORAS DA PROMOÇÃO!</p>
              <div className="flex justify-center gap-4 mb-6 text-3xl font-black">
                <div className="bg-black text-white px-6 py-3 rounded-xl">{timeLeft.hours}h</div>
                <div className="bg-black text-white px-6 py-3 rounded-xl">{timeLeft.minutes}m</div>
                <div className="bg-black text-white px-6 py-3 rounded-xl">{timeLeft.seconds}s</div>
              </div>
              
              <a href="https://pay.kirvano.com/8ad5464c-9e57-4be3-97fa-21f8b322335f" target="_blank" rel="noopener noreferrer" className="bg-black text-yellow-400 text-2xl md:text-3xl font-black py-6 px-12 rounded-xl transform hover:scale-105 transition-all duration-300 shadow-2xl w-full md:w-auto inline-block text-center">
                👉 GARANTIR MINHA VAGA POR R$ 29,99 AGORA!
              </a>
              
              <p className="text-lg mt-4">Apenas {remainingSpots} vagas restantes!</p>
            </div>
          </div>

          <div className="text-gray-400 text-sm">
            <p className="mb-2">🔒 Compra 100% segura e protegida</p>
            <p>💳 Aceitamos PIX, cartão e boleto</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 py-8 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <div className="flex justify-center items-center gap-8 mb-4">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-400" />
                <span className="text-sm">Garantia de 7 dias</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-500" />
                <span className="text-sm">Suporte especializado</span>
              </div>
            </div>
          </div>
          
          {/* Política de Privacidade */}
          <div className="bg-gray-900 rounded-lg p-6 mb-6 text-left">
            <h3 className="text-xl font-bold text-blue-500 mb-4 text-center">📋 Política de Privacidade</h3>
            
            <div className="space-y-4 text-sm text-gray-300">
              <div>
                <h4 className="font-semibold text-blue-400 mb-2">1. Coleta de Informações</h4>
                <p>Coletamos apenas as informações necessárias para processar sua compra e fornecer acesso ao curso, incluindo nome, e-mail e dados de pagamento.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-blue-400 mb-2">2. Uso das Informações</h4>
                <p>Suas informações são utilizadas exclusivamente para:</p>
                <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
                  <li>Processar pagamentos e confirmar transações</li>
                  <li>Fornecer acesso ao conteúdo do curso</li>
                  <li>Enviar atualizações importantes sobre o curso</li>
                  <li>Oferecer suporte técnico quando necessário</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-blue-400 mb-2">3. Proteção de Dados</h4>
                <p>Implementamos medidas de segurança rigorosas para proteger suas informações pessoais. Utilizamos criptografia SSL e não armazenamos dados de cartão de crédito em nossos servidores.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-blue-400 mb-2">4. Compartilhamento de Dados</h4>
                <p>Não vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros, exceto quando necessário para processar pagamentos através de nossos parceiros de pagamento seguros.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-blue-400 mb-2">5. Cookies</h4>
                <p>Utilizamos cookies para melhorar sua experiência de navegação e analisar o tráfego do site. Você pode desabilitar os cookies nas configurações do seu navegador.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-blue-400 mb-2">6. Seus Direitos</h4>
                <p>Você tem o direito de acessar, corrigir ou excluir suas informações pessoais. Para exercer esses direitos, entre em contato conosco através do e-mail: <span className="text-blue-400">contato@cursoimportacao.com</span></p>
              </div>
              
              <div>
                <h4 className="font-semibold text-blue-400 mb-2">7. Alterações na Política</h4>
                <p>Esta política pode ser atualizada periodicamente. Notificaremos sobre mudanças significativas através do e-mail cadastrado.</p>
              </div>
              
              <div className="bg-blue-900 bg-opacity-50 p-4 rounded-lg border border-blue-500">
                <h4 className="font-semibold text-blue-400 mb-2">📞 Contato</h4>
                <p>Para dúvidas sobre esta política de privacidade:</p>
                <p className="text-blue-400 font-semibold">E-mail: contato@cursoimportacao.com</p>
                <p className="text-blue-400 font-semibold">WhatsApp: (11) 99999-9999</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 pt-6">
            <p className="text-gray-400 text-sm">
              © 2025 Curso Importação Master. Todos os direitos reservados.
            </p>
            <p className="text-gray-500 text-xs mt-2">
              Este produto não garante resultados. Os resultados dependem do seu esforço e dedicação.
            </p>
            <p className="text-blue-400 text-xs mt-2">
              Ao adquirir este curso, você concorda com nossa Política de Privacidade acima.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;