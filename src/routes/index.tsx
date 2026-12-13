import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight, ArrowUpRight, Bike, Check, ChevronDown, Clock, MapPin,
  Menu as MenuIcon, MessageCircle, PackageCheck, Phone, ShieldCheck,
  Star, Utensils, X, Flame, HeartHandshake, Sparkles
} from "lucide-react";

const phone = "5562991922885";
const whatsapp = `https://wa.me/${phone}?text=${encodeURIComponent("Olá! Gostaria de fazer um pedido.")}`;
const address = "R. FV 32, 752-888 - Residencial Forteville, Goiânia - GO, 74370-818";
const mapUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(address);

const navigation = [
  ["Início", "#inicio"],
  ["Diferenciais", "#diferenciais"],
  ["Sobre", "#sobre"],
  ["Serviços", "#servicos"],
  ["Resultados", "#resultados"],
  ["Depoimentos", "#depoimentos"],
  ["FAQ", "#faq"],
  ["Contato", "#contato"],
];

const faqs = [
  ["Como faço meu pedido?", "É simples: toque em qualquer botão de WhatsApp do site e fale diretamente com a Sabor De Pizza para consultar o cardápio e fazer seu pedido."],
  ["Vocês fazem entrega?", "Consulte pelo WhatsApp a disponibilidade, as condições e a área de entrega para o seu endereço."],
  ["Posso retirar meu pedido no local?", "Sim. Entre em contato pelo WhatsApp para combinar seu pedido e a retirada."],
  ["Onde fica a pizzaria?", "Estamos no Residencial Forteville, em Goiânia - GO. Você pode abrir a localização pelo link de endereço na seção de contato."],
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sabor De Pizza | Goiânia - GO" },
      { name: "description", content: "Peça sua pizza na Sabor De Pizza, no Residencial Forteville em Goiânia. Consulte opções e disponibilidade pelo WhatsApp." },
      { property: "og:title", content: "Sabor De Pizza | Goiânia" },
      { property: "og:description", content: "Um bom momento merece uma boa pizza. Faça seu pedido pelo WhatsApp." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -48px 0px" });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <section className="hero" id="inicio">
        <header className="site-header">
          <button className="nav-action menu-trigger" type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} aria-controls="site-menu" onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={22} /> : <MenuIcon size={22} />}<span>Menu</span>
          </button>
          <a className="brand" href="#inicio" aria-label="Sabor De Pizza - início">
            <span className="brand-script">Sabor</span><span className="brand-name">DE PIZZA</span>
          </a>
          <a className="nav-action order-link" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={20} strokeWidth={1.8} /><span>Fazer pedido</span></a>
        </header>

        <div className={`menu-overlay ${menuOpen ? "is-open" : ""}`} id="site-menu" aria-hidden={!menuOpen}>
          <nav className="menu-panel" aria-label="Navegação principal">
            <span className="eyebrow-script">Explore nosso espaço</span>
            {navigation.map(([label, href], index) => (
              <a href={href} key={href} style={{ transitionDelay: menuOpen ? `${index * 45}ms` : "0ms" }} tabIndex={menuOpen ? 0 : -1} onClick={closeMenu}>{label}<ArrowUpRight size={19} /></a>
            ))}
            <a className="menu-order" tabIndex={menuOpen ? 0 : -1} href={whatsapp} target="_blank" rel="noreferrer" onClick={closeMenu}>Pedir pelo WhatsApp <ArrowRight size={18} /></a>
          </nav>
        </div>

        <div className="hero-copy">
          <span className="eyebrow-script hero-kicker">Um sabor que fica na memória</span>
          <h1>Seu momento.<br className="mobile-break" /> Sua pizza.</h1>
          <p>Reúna quem você gosta e deixe o sabor fazer parte da ocasião.<br className="desktop-break" /> A gente espera seu pedido.</p>
          <a className="button-primary" href={whatsapp} target="_blank" rel="noreferrer">PEÇA PELO WHATSAPP <ArrowUpRight size={16} /></a>
        </div>
        <div className="hero-flour" aria-hidden="true" />
        <div className="hero-tomatoes" aria-hidden="true"><span /><span /></div>
        <div className="hero-basil hero-basil-one" aria-hidden="true" />
        <div className="hero-basil hero-basil-cluster" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <div className="hero-pizza-wrap" aria-hidden="true">
          <img className="hero-pizza" src="https://media-cdn.grubhub.com/image/upload/d_search%3Abrowse-images%3Adefault.jpg/w_1200%2Cq_auto%2Cfl_lossy%2Cdpr_auto%2Cc_fill%2Cf_auto%2Ch_800%2Cg_center/tcdim6jjfplivssmrnqx" alt="" fetchPriority="high" width="800" height="800" />
        </div>
        <div className="hero-scroll" aria-hidden="true"><span>Role para descobrir</span><i /></div>
      </section>

      <section className="benefits-section section-shell" id="diferenciais">
        <div className="section-heading reveal">
          <span className="eyebrow-script">O cuidado está nos detalhes</span>
          <h2>Uma boa experiência,<br />do primeiro oi à última fatia.</h2>
          <p>Mais do que matar a fome, queremos fazer parte dos momentos que merecem ser aproveitados.</p>
        </div>
        <div className="benefits-grid">
          <article className="benefit-item reveal"><span className="benefit-icon"><Flame size={24} /></span><span className="way-index">01 / SABOR</span><h3>Sabor para lembrar</h3><p>Pizza feita para transformar uma refeição simples em um momento especial.</p></article>
          <article className="benefit-item reveal"><span className="benefit-icon"><HeartHandshake size={24} /></span><span className="way-index">02 / ATENDIMENTO</span><h3>Atendimento próximo</h3><p>Um canal direto para tirar dúvidas, consultar opções e cuidar do seu pedido.</p></article>
          <article className="benefit-item reveal"><span className="benefit-icon"><Sparkles size={24} /></span><span className="way-index">03 / PRATICIDADE</span><h3>Praticidade no pedido</h3><p>Fale com a gente pelo WhatsApp e combine a melhor forma de aproveitar.</p></article>
        </div>
      </section>

      <section className="intro-section section-shell" id="sobre">
        <div className="section-heading reveal">
          <span className="eyebrow-script">Sobre a Sabor De Pizza</span>
          <h2>Tem coisa melhor que<br />uma boa pizza?</h2>
          <p>Na Sabor De Pizza, o convite é simples: escolher o seu momento, chamar quem importa e aproveitar. Estamos no Residencial Forteville, em Goiânia, prontos para fazer parte da sua próxima refeição.</p>
          <a className="text-link" href={mapUrl} target="_blank" rel="noreferrer">Conheça nossa localização <ArrowUpRight size={16} /></a>
        </div>
        <div className="intro-stats reveal" id="resultados">
          <div className="rating-number">4,2<span>/5</span></div>
          <div className="rating-detail"><div className="stars" aria-label="Avaliação 4,2 de 5">{[1, 2, 3, 4, 5].map((star) => <Star key={star} size={15} fill="currentColor" strokeWidth={1.5} />)}</div><span>Com base em 71 avaliações no Google</span></div>
        </div>
      </section>

      <section className="experience-section" id="servicos">
        <div className="experience-image reveal">
          <img src="https://images.pexels.com/photos/16677739/pexels-photo-16677739/free-photo-of-pizza-with-prosciutto-and-arugula.jpeg?auto=compress&dpr=1&h=1200&w=1800" alt="Pizza com ingredientes frescos sobre uma bancada escura" loading="lazy" width="2048" height="1152" />
          <span className="image-note">Uma pausa com mais sabor</span>
        </div>
        <div className="experience-copy reveal">
          <span className="eyebrow-script">Nossos serviços</span>
          <h2>O melhor jeito<br />é como você gosta.</h2>
          <p>Escolha como aproveitar sua pizza: no nosso espaço, para levar ou recebendo em casa. Consulte a disponibilidade e os detalhes diretamente com a equipe.</p>
          <div className="service-list">
            <div><Utensils size={19} /><span><strong>Consumo no local</strong><small>Venha aproveitar no nosso espaço.</small></span></div>
            <div><PackageCheck size={19} /><span><strong>Pedido para retirada</strong><small>Combine seu pedido e retire no local.</small></span></div>
            <div><Bike size={19} /><span><strong>Entrega</strong><small>Consulte área e condições pelo WhatsApp.</small></span></div>
          </div>
          <a className="button-primary" href={whatsapp} target="_blank" rel="noreferrer">CONSULTAR OPÇÕES <ArrowUpRight size={16} /></a>
        </div>
      </section>

      <section className="results-section section-shell">
        <div className="section-heading reveal">
          <span className="eyebrow-script">A confiança de quem já pediu</span>
          <h2>Uma história construída<br />a cada experiência.</h2>
          <p>O carinho de quem escolhe a Sabor De Pizza é o que nos inspira a continuar.</p>
        </div>
        <div className="results-grid">
          <div className="result-card reveal"><strong>4,2<span>/5</span></strong><div className="stars">★★★★★</div><small>Nota média no Google</small></div>
          <div className="result-card reveal"><strong>71</strong><div className="result-rule" /><small>Avaliações compartilhadas</small></div>
          <div className="result-card reveal"><strong>Goiânia</strong><div className="result-rule" /><small>Residencial Forteville</small></div>
        </div>
      </section>

      <section className="reviews-section" id="depoimentos">
        <div className="section-shell">
          <div className="section-heading reveal">
            <span className="eyebrow-script">Depoimentos</span>
            <h2>Palavras de quem já esteve aqui.</h2>
            <p>Algumas opiniões compartilhadas por clientes no Google.</p>
          </div>
          <div className="reviews-grid">
            <article className="review-item reveal"><span className="quote-mark">“</span><p>Atendimento rápido, preço em conta e pizza uma delícia ... tudo muito bom.</p><div className="review-meta"><span className="stars">★★★★★</span><span>Avaliação no Google</span></div></article>
            <article className="review-item reveal"><span className="quote-mark">“</span><p>Excelente, recomendo. Simpatia, bom atendimento e sabor incrível.</p><div className="review-meta"><span className="stars">★★★★★</span><span>Avaliação no Google</span></div></article>
            <article className="review-item reveal"><span className="quote-mark">“</span><p>Todas as pizzas feitas com capricho e uma excelência no trabalho.</p><div className="review-meta"><span className="stars">★★★★★</span><span>Avaliação no Google</span></div></article>
          </div>
          <div className="reviews-foot"><span>Nota geral <strong>4,2/5</strong> · 71 avaliações</span><a className="text-link" href="https://www.google.com/search?q=Pizzaria+Sabor+De+Pizza+Goi%C3%A2nia" target="_blank" rel="noreferrer">Ver no Google <ArrowUpRight size={16} /></a></div>
        </div>
      </section>

      <section className="faq-section section-shell" id="faq">
        <div className="faq-intro reveal"><span className="eyebrow-script">Dúvidas frequentes</span><h2>O que você precisa saber.</h2><p>Se ainda ficou alguma dúvida, estamos a uma mensagem de distância.</p><a className="text-link" href={whatsapp} target="_blank" rel="noreferrer">Pergunte pelo WhatsApp <ArrowRight size={17} /></a></div>
        <div className="faq-list reveal">{faqs.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}<ChevronDown size={19} /></summary><p>{answer}</p></details>)}</div>
      </section>

      <section className="contact-section section-shell" id="contato">
        <div className="contact-copy reveal">
          <span className="eyebrow-script">Contato e agendamento</span>
          <h2>Seu próximo pedido<br />começa com um oi.</h2>
          <p>Chame a Sabor De Pizza para consultar o cardápio, horários e disponibilidade. Vamos conversar?</p>
          <a className="button-primary" href={whatsapp} target="_blank" rel="noreferrer">CHAMAR NO WHATSAPP <ArrowUpRight size={16} /></a>
        </div>
        <div className="contact-details reveal">
          <div className="contact-detail"><span className="detail-icon"><MapPin size={19} /></span><div><small>ENDEREÇO</small><a href={mapUrl} target="_blank" rel="noreferrer">{address}</a></div></div>
          <div className="contact-detail"><span className="detail-icon"><Phone size={19} /></span><div><small>TELEFONE / WHATSAPP</small><a href="tel:+5562991922885">(62) 99192-2885</a></div></div>
          <div className="contact-detail"><span className="detail-icon"><Clock size={19} /></span><div><small>HORÁRIOS</small><span>Consulte os horários de funcionamento pelo WhatsApp.</span></div></div>
          <div className="contact-map"><a href={mapUrl} target="_blank" rel="noreferrer"><MapPin size={17} /> Abrir localização no mapa <ArrowUpRight size={15} /></a></div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <a className="brand footer-brand" href="#inicio" aria-label="Sabor De Pizza - início"><span className="brand-script">Sabor</span><span className="brand-name">DE PIZZA</span></a>
          <p>Um bom momento merece uma boa pizza.</p>
          <a className="footer-order" href={whatsapp} target="_blank" rel="noreferrer">Faça seu pedido <ArrowUpRight size={15} /></a>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Sabor De Pizza. Todos os direitos reservados.</span><a href={mapUrl} target="_blank" rel="noreferrer">Goiânia, Goiás <ArrowUpRight size={13} /></a></div>
      </footer>
      <a className="floating-whatsapp" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Fazer pedido pelo WhatsApp"><MessageCircle size={23} /></a>
    </main>
  );
}
