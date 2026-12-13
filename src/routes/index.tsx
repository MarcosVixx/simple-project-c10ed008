import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Bike,
  Clock3,
  MapPin,
  Menu as MenuIcon,
  MessageCircle,
  PackageCheck,
  Phone,
  Star,
  Utensils,
  X,
} from "lucide-react";

const phone = "5562991922885";
const whatsapp = `https://wa.me/${phone}?text=${encodeURIComponent("Olá! Gostaria de fazer um pedido.")}`;
const address = "R. FV 32, 752-888 - Residencial Forteville, Goiânia - GO, 74370-818";
const mapUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(address);

const navigation = [
  ["Início", "#inicio"],
  ["Nossa essência", "#sobre"],
  ["Como pedir", "#pedir"],
  ["Avaliações", "#avaliacoes"],
  ["Contato", "#contato"],
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sabor De Pizza | Goiânia - GO" },
      {
        name: "description",
        content:
          "Peça sua pizza na Sabor De Pizza, no Residencial Forteville em Goiânia. Consulte opções e disponibilidade pelo WhatsApp.",
      },
      { property: "og:title", content: "Sabor De Pizza | Goiânia" },
      {
        property: "og:description",
        content: "Um bom momento merece uma boa pizza. Faça seu pedido pelo WhatsApp.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <section className="hero" id="inicio">
        <header className="site-header">
          <button
            className="nav-action menu-trigger"
            type="button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <MenuIcon size={22} />}
            <span>Menu</span>
          </button>

          <a className="brand" href="#inicio" aria-label="Sabor De Pizza - início">
            <span className="brand-script">Sabor</span>
            <span className="brand-name">DE PIZZA</span>
          </a>

          <a className="nav-action order-link" href={whatsapp} target="_blank" rel="noreferrer">
            <MessageCircle size={20} strokeWidth={1.8} />
            <span>Fazer pedido</span>
          </a>
        </header>

        <div
          className={`menu-overlay ${menuOpen ? "is-open" : ""}`}
          id="site-menu"
          aria-hidden={!menuOpen}
        >
          <nav className="menu-panel" aria-label="Navegação principal">
            <span className="eyebrow-script">Explore nosso espaço</span>
            {navigation.map(([label, href], index) => (
              <a
                href={href}
                key={href}
                style={{ transitionDelay: menuOpen ? `${index * 55}ms` : "0ms" }}
                tabIndex={menuOpen ? 0 : -1}
                onClick={closeMenu}
              >
                {label}
                <ArrowUpRight size={19} />
              </a>
            ))}
            <a className="menu-order" tabIndex={menuOpen ? 0 : -1} href={whatsapp} target="_blank" rel="noreferrer" onClick={closeMenu}>
              Pedir pelo WhatsApp <ArrowRight size={18} />
            </a>
          </nav>
        </div>

        <div className="hero-copy">
          <span className="eyebrow-script hero-kicker">Um sabor que fica na memória</span>
          <h1>Seu momento.<br className="mobile-break" /> Sua pizza.</h1>
          <p>
            Reúna quem você gosta e deixe o sabor fazer parte da ocasião.
            <br className="desktop-break" /> A gente espera seu pedido.
          </p>
          <a className="button-primary" href={whatsapp} target="_blank" rel="noreferrer">
            PEÇA PELO WHATSAPP <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="hero-flour" aria-hidden="true" />
        <div className="hero-tomatoes" aria-hidden="true">
          <span />
          <span />
        </div>
        <div className="hero-basil hero-basil-one" aria-hidden="true" />
        <div className="hero-basil hero-basil-cluster" aria-hidden="true">
          <i /><i /><i /><i /><i />
        </div>

        <div className="hero-pizza-wrap" aria-hidden="true">
          <img
            className="hero-pizza"
            src="https://media-cdn.grubhub.com/image/upload/d_search%3Abrowse-images%3Adefault.jpg/w_1200%2Cq_auto%2Cfl_lossy%2Cdpr_auto%2Cc_fill%2Cf_auto%2Ch_800%2Cg_center/tcdim6jjfplivssmrnqx"
            alt=""
            fetchPriority="high"
            width="800"
            height="800"
          />
        </div>
        <div className="hero-scroll" aria-hidden="true">
          <span>Role para descobrir</span>
          <i />
        </div>
      </section>

      <section className="intro-section section-shell" id="sobre">
        <div className="section-heading">
          <span className="eyebrow-script">Feito para compartilhar</span>
          <h2>Tem coisa melhor que<br />uma boa pizza?</h2>
          <p>
            Na Sabor De Pizza, o convite é simples: escolher o seu momento,
            chamar quem importa e aproveitar. Estamos no Residencial Forteville, em Goiânia.
          </p>
        </div>
        <div className="intro-stats" aria-label="Avaliação da pizzaria">
          <div className="rating-number">4,2<span>/5</span></div>
          <div className="rating-detail">
            <div className="stars" aria-label="Avaliação 4,2 de 5">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={15} fill="currentColor" strokeWidth={1.5} />
              ))}
            </div>
            <span>Com base em 71 avaliações no Google</span>
          </div>
        </div>
      </section>

      <section className="experience-section">
        <div className="experience-image">
          <img
            src="https://images.pexels.com/photos/16677739/pexels-photo-16677739/free-photo-of-pizza-with-prosciutto-and-arugula.jpeg?auto=compress&dpr=1&h=1200&w=1800"
            alt="Pizza com ingredientes frescos sobre uma bancada escura"
            loading="lazy"
            width="2048"
            height="1152"
          />
          <span className="image-note">Uma pausa com mais sabor</span>
        </div>
        <div className="experience-copy">
          <span className="eyebrow-script">Do seu jeito</span>
          <h2>O melhor jeito<br />é como você gosta.</h2>
          <p>
            Para aproveitar por aqui, levar com você ou receber sem contato.
            Escolha a forma que combina com o seu momento.
          </p>
          <a className="text-link" href={whatsapp} target="_blank" rel="noreferrer">
            Converse com a gente <ArrowRight size={17} />
          </a>
        </div>
      </section>

      <section className="ways-section section-shell" id="pedir">
        <div className="section-heading">
          <span className="eyebrow-script">Do nosso forno para o seu momento</span>
          <h2>Escolha como aproveitar</h2>
          <p>Três jeitos de ter a Sabor De Pizza por perto.</p>
        </div>
        <div className="ways-grid">
          <article className="way-item">
            <span className="way-icon"><Utensils size={24} strokeWidth={1.5} /></span>
            <span className="way-index">01 / NO LOCAL</span>
            <h3>Refeição no local</h3>
            <p>Venha aproveitar sua pizza no nosso espaço.</p>
          </article>
          <article className="way-item">
            <span className="way-icon"><PackageCheck size={24} strokeWidth={1.5} /></span>
            <span className="way-index">02 / PARA LEVAR</span>
            <h3>Para viagem</h3>
            <p>Faça seu pedido e leve esse momento com você.</p>
          </article>
          <article className="way-item">
            <span className="way-icon"><Bike size={24} strokeWidth={1.5} /></span>
            <span className="way-index">03 / ENTREGA</span>
            <h3>Entrega sem contato</h3>
            <p>Consulte pelo WhatsApp as condições de entrega.</p>
          </article>
        </div>
        <div className="center-cta">
          <a className="button-primary" href={whatsapp} target="_blank" rel="noreferrer">
            FALE COM A PIZZARIA <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      <section className="reviews-section" id="avaliacoes">
        <div className="section-shell">
          <div className="section-heading">
            <span className="eyebrow-script">Quem prova, conta</span>
            <h2>Palavras de quem já esteve aqui.</h2>
            <p>Algumas opiniões compartilhadas por clientes no Google.</p>
          </div>
          <div className="reviews-grid">
            <article className="review-item">
              <span className="quote-mark">“</span>
              <p>Atendimento rápido, preço em conta e pizza uma delícia ... tudo muito bom.</p>
              <div className="review-meta"><span className="stars">★★★★★</span><span>Avaliação no Google</span></div>
            </article>
            <article className="review-item">
              <span className="quote-mark">“</span>
              <p>Excelente, recomendo. Simpatia, bom atendimento e sabor incrível.</p>
              <div className="review-meta"><span className="stars">★★★★★</span><span>Avaliação no Google</span></div>
            </article>
            <article className="review-item">
              <span className="quote-mark">“</span>
              <p>Todas as pizzas feitas com capricho e uma excelência no trabalho.</p>
              <div className="review-meta"><span className="stars">★★★★★</span><span>Avaliação no Google</span></div>
            </article>
          </div>
          <div className="reviews-foot">
            <span>Nota geral <strong>4,2/5</strong> · 71 avaliações</span>
            <a className="text-link" href="https://www.google.com/search?q=Pizzaria+Sabor+De+Pizza+Goi%C3%A2nia" target="_blank" rel="noreferrer">
              Ver no Google <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <section className="contact-section section-shell" id="contato">
        <div className="contact-copy">
          <span className="eyebrow-script">Estamos por aqui</span>
          <h2>Seu próximo pedido<br />começa com um oi.</h2>
          <p>Chame a Sabor De Pizza para consultar o cardápio, horários e disponibilidade.</p>
          <a className="button-primary" href={whatsapp} target="_blank" rel="noreferrer">
            CHAMAR NO WHATSAPP <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="contact-details">
          <div className="contact-detail">
            <span className="detail-icon"><MapPin size={19} /></span>
            <div><small>ENDEREÇO</small><a href={mapUrl} target="_blank" rel="noreferrer">{address}</a></div>
          </div>
          <div className="contact-detail">
            <span className="detail-icon"><Phone size={19} /></span>
            <div><small>TELEFONE / WHATSAPP</small><a href="tel:+5562991922885">(62) 99192-2885</a></div>
          </div>
          <div className="contact-detail">
            <span className="detail-icon"><Clock3 size={19} /></span>
            <div><small>HORÁRIOS</small><span>Consulte os horários de funcionamento pelo WhatsApp.</span></div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <a className="brand footer-brand" href="#inicio" aria-label="Sabor De Pizza - início">
            <span className="brand-script">Sabor</span>
            <span className="brand-name">DE PIZZA</span>
          </a>
          <p>Um bom momento merece uma boa pizza.</p>
          <a className="footer-order" href={whatsapp} target="_blank" rel="noreferrer">
            Faça seu pedido <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Sabor De Pizza. Todos os direitos reservados.</span>
          <a href={mapUrl} target="_blank" rel="noreferrer">Goiânia, Goiás <ArrowUpRight size={13} /></a>
        </div>
      </footer>
    </main>
  );
}
