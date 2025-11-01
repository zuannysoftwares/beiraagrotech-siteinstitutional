import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function App() {
  return (
    <div className="font-montserrat text-gray-800">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 bg-white shadow-md sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-green-700">BeiraAgroTech</h1>
        <div className="space-x-6 text-sm font-medium">
          <a href="#home" className="hover:text-green-700">Home</a>
          <a href="#sobre" className="hover:text-green-700">Sobre</a>
          <a href="#produtos" className="hover:text-green-700">Produtos</a>
          <a href="#missao" className="hover:text-green-700">Missão</a>
          <a href="#contato" className="hover:text-green-700">Contato</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="bg-[url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1400&q=80')] bg-cover bg-center text-white text-center py-40">
        <div className="bg-black/50 py-20 px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Tecnologia que cultiva o futuro da Beira.</h2>
          <p className="text-lg md:text-xl mb-6 max-w-2xl mx-auto">
            Desenvolvemos soluções de software inteligentes para uma agricultura mais eficiente, sustentável e digital.
          </p>
          <a href="#produtos" className="bg-green-700 hover:bg-green-800 px-6 py-3 rounded-full font-semibold text-white transition">
            Conheça nossos produtos
          </a>
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-green-700 mb-6">Sobre Nós</h3>
          <p className="text-lg leading-relaxed">
            A <b>BeiraAgroTech</b> é uma empresa de tecnologia agrícola sediada no Fundão, especializada em softwares que ajudam produtores e cooperativas
            a melhorar a eficiência hídrica, a rastreabilidade e a sustentabilidade das suas operações.
          </p>
          <p className="text-lg leading-relaxed mt-4">
            Com mais de 11 anos de experiência em desenvolvimento de software .NET, temos como missão unir inovação e natureza para transformar o setor agrícola da Beira Baixa.
          </p>
        </div>
      </section>

      {/* Produtos */}
      <section id="produtos" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-green-700 mb-10">Nossos Produtos</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[{
              title: 'IrrigaBeira',
              desc: 'Sistema inteligente de rega que otimiza o uso da água e energia, reduzindo custos em até 25%.',
              icon: '💧'
            }, {
              title: 'ColheitaPro',
              desc: 'Gestão de colheita e mão de obra sazonal, ideal para produtores de cereja e olival.',
              icon: '🍒'
            }, {
              title: 'TraçoBio',
              desc: 'Caderno de campo digital e rastreabilidade BIO e IGP, simplificando auditorias e certificações.',
              icon: '🌱'
            }].map((p) => (
              <div key={p.title} className="p-8 bg-gray-50 rounded-2xl shadow-md hover:shadow-lg transition">
                <div className="text-5xl mb-4">{p.icon}</div>
                <h4 className="text-2xl font-semibold mb-2 text-green-700">{p.title}</h4>
                <p className="text-gray-700">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Missão */}
      <section id="missao" className="bg-green-700 text-white py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold mb-6">Nossa Missão</h3>
          <p className="text-lg leading-relaxed">
            Desenvolver tecnologia acessível e local que melhore a eficiência, sustentabilidade e prosperidade do setor agrícola da Beira Baixa.
          </p>
          <p className="text-lg leading-relaxed mt-4">
            Acreditamos que o futuro da agricultura portuguesa depende da união entre inovação, dados e respeito pela natureza.
          </p>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-green-700 mb-10">Entre em Contato</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="text-left space-y-4">
              <p className="flex items-center gap-3"><MapPin className="text-green-700"/> Caminho Vale de Canas, 155 – Fundão</p>
              <p className="flex items-center gap-3"><Phone className="text-green-700"/> +351 910 687 991</p>
              <p className="flex items-center gap-3"><Mail className="text-green-700"/> info@beiraagrotech.pt</p>
            </div>
            <form action="https://formspree.io/f/mwkggzdo" method="POST" className="bg-white p-8 rounded-2xl shadow-md text-left space-y-4">
              <input type="text" name="nome" placeholder="Nome" required className="w-full border p-3 rounded-md" />
              <input type="email" name="email" placeholder="Email" required className="w-full border p-3 rounded-md" />
              <textarea name="mensagem" rows="4" placeholder="Mensagem" required className="w-full border p-3 rounded-md"></textarea>
              <button type="submit" className="bg-green-700 hover:bg-green-800 text-white px-6 py-2 rounded-md font-semibold transition">Enviar</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-800 text-white text-center py-6 text-sm">
        © 2025 BeiraAgroTech. Todos os direitos reservados. Desenvolvido com orgulho na Beira Baixa.
      </footer>
    </div>
  );
}
