import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  BadgeCheck,
  Brain,
  Check,
  CircleDot,
  Instagram,
  Leaf,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const whatsappUrl = "https://wa.me/5547988478611";

const links = {
  instagram: "https://www.instagram.com/binutricionista?igsh=MWpnaG81M3J5aDU0ZQ==",
  whatsapp: whatsappUrl,
  comunidade: "https://chat.whatsapp.com/KuzkpAnVPPs4vys59BdHWi",
  app: "https://chatgpt.com/g/g-6909078b7520819190cd1fc37bb12c47-entenda-sua-fome-bianca-nutri-comportamental?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZnRzaARlgEJleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAaeKxTXSSbZd3y4LISgmpzqhxqDFSZLCDA74gq8jRVm-C8Y92ogAS5ml1DzyPw_aem_T6avYNeVaoluw20JGhOVDg",
  doctoralia: "https://www.doctoralia.com.br/bianca-goncalves-3/nutricionista/sao-paulo?utm_campaign=1079226&utm_medium=link&utm_source=widget&utm_term=instagram-profile-link&utm_content=link_in_bio&fbclid=PAZnRzaARlgBpleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAadiTcdunlMnoswOH-FeNuWfqna4LKK2m7BZ2TC14RNcJNAEevXSRtT-EV5S9A_aem_dP2BlX3MwyKjLDF2StoM7g",
};

const assets = {
  heroProduct:
    "https://img.imageboss.me/orbitpages/width/425/withoutEnlargement:true/sites/542521/2026/03/2.png",
  ebook:
    "https://img.imageboss.me/orbitpages/width/300/withoutEnlargement:true/sites/542521/2026/03/ENTENDER-SUA-FOME-8-e1775944217859.png",
  package:
    "https://img.imageboss.me/orbitpages/width/300/withoutEnlargement:true/sites/542521/2026/03/DIREITA-1-e1775944002601.png",
  bianca:
    "https://img.imageboss.me/orbitpages/width/425/withoutEnlargement:true/sites/542521/2026/03/bibi.png",
  proofOne:
    "https://img.imageboss.me/orbitpages/cdn/withoutEnlargement:true/sites/542521/2026/03/WhatsApp-Image-2026-03-17-at-14.40.16-300x176.jpeg",
  proofTwo:
    "https://img.imageboss.me/orbitpages/cdn/withoutEnlargement:true/sites/542521/2026/03/PROVA-SOCIAL-1-300x149.png",
  proofThree:
    "https://img.imageboss.me/orbitpages/cdn/withoutEnlargement:true/sites/542521/2026/03/PROVA-SOCIAL-3-1-300x192.png",
  guarantee:
    "https://img.imageboss.me/orbitpages/width/250/withoutEnlargement:true/sites/542521/2026/03/selo-garantia-7dias.png",
};

const valueItems = [
  {
    icon: Brain,
    title: "Entender fome e impulso",
    text: "Perceba por que você come mesmo sem fome e o que costuma aparecer antes da comida.",
  },
  {
    icon: CircleDot,
    title: "Reconhecer padrões",
    text: "Identifique gatilhos emocionais, repetições e momentos em que o automático assume.",
  },
  {
    icon: Leaf,
    title: "Criar escolhas mais conscientes",
    text: "Abra uma pausa entre o impulso e a ação para construir uma relação mais clara com a comida.",
  },
  {
    icon: Sparkles,
    title: "Construir constância",
    text: "Continue sem perfeccionismo, sem culpa e sem depender de motivação todos os dias.",
  },
];

const processSteps = [
  {
    label: "01",
    title: "Consciência",
    text: "Você passa a perceber padrões, reconhecer gatilhos e diferenciar fome de impulso.",
  },
  {
    label: "02",
    title: "Interrupção",
    text: "Você aprende a criar pequenas pausas entre o sentir e o comer, abrindo espaço para novas escolhas.",
  },
  {
    label: "03",
    title: "Continuidade",
    text: "Você constrói constância sem depender de motivação, perfeição ou recomeço.",
  },
];

const packageFeatures = [
  "Ebook LeveMente",
  "Guia Prático: Como Sair do Automático",
  "Protocolo 7 dias",
  "Mentor IA",
  "Comunidade exclusiva",
];

function CtaButton({ children = "Quero o pacote completo", className = "" }) {
  return (
    <a className={`cta-button ${className}`} href={whatsappUrl} target="_blank" rel="noreferrer">
      <span>{children}</span>
      <ArrowRight aria-hidden="true" size={18} />
    </a>
  );
}

function SectionEyebrow({ children }) {
  return <p className="section-eyebrow">{children}</p>;
}

function App() {
  const rootRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.from("[data-hero]", {
        y: 28,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
      });

      gsap.utils.toArray("[data-reveal]").forEach((item) => {
        gsap.from(item, {
          autoAlpha: 0,
          y: 34,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 82%",
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={rootRef} className="min-h-screen overflow-x-hidden bg-cream text-charcoal">
      <nav id="navigation-section" className="site-nav" aria-label="Navegação principal">
        <a href="#hero-section" className="brand-mark" aria-label="LeveMente início">
          <span className="brand-orb" aria-hidden="true" />
          <span>LeveMente</span>
        </a>
        <div className="nav-links" aria-label="Seções da página">
          <a href="#process-section">Método</a>
          <a href="#proof-or-positioning-section">Resultados</a>
          <a href="#conversion-section">Oferta</a>
          <a href="#footer-section">Bianca</a>
        </div>
        <CtaButton className="nav-cta">Quero o pacote</CtaButton>
      </nav>

      <section id="hero-section" className="hero-section">
        <div className="hero-grid">
          <div className="hero-copy">
            <p data-hero className="hero-kicker">
              Nutrição comportamental para sair do automático alimentar
            </p>
            <h1 data-hero>
              <span>Clareza para</span>
              <span>sair do ciclo de</span>
              <span>recomeçar</span>
              <em>dietas.</em>
            </h1>
            <p data-hero className="hero-lead">
              Não é sobre começar mais uma dieta. É sobre entender o que acontece antes da
              comida, reconhecer seus impulsos e construir constância sem culpa.
            </p>
            <div data-hero className="hero-actions">
              <CtaButton />
              <a className="secondary-link" href="#process-section">
                Ver método
              </a>
            </div>
            {/* <div data-hero className="hero-proof">
              <span>Pacote completo R$29,70</span>
              <span>Ebook essencial R$9,70</span>
              <span>Garantia de 7 dias</span>
            </div> */}
          </div>

          <div data-hero className="hero-media" aria-label="Capa do material LeveMente">
            <div className="media-shell">
              <img src={assets.heroProduct} alt="Capa do material LeveMente" />
            </div>
          </div>
        </div>
      </section>

      <section id="value-section" className="section-pad bg-cream">
        <div className="content-wrap">
          <div data-reveal className="section-heading">
            <SectionEyebrow>Valor prático</SectionEyebrow>
            <h2>
              Um guia para observar mais, reagir menos e continuar com mais confiança.
            </h2>
          </div>
          <div className="value-grid">
            {valueItems.map((item) => {
              const Icon = item.icon;
              return (
                <article data-reveal className="value-card" key={item.title}>
                  <Icon aria-hidden="true" size={26} />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="proof-or-positioning-section" className="proof-section">
        <div className="content-wrap proof-grid">
          <div data-reveal className="proof-copy">
            <SectionEyebrow>Posicionamento</SectionEyebrow>
            <blockquote>
              O problema não é falta de força de vontade. É falta de entendimento sobre o que
              acontece antes da comida.
            </blockquote>
            <p>
              A proposta do LeveMente é ajudar você a compreender comportamento alimentar,
              gatilhos e escolhas sem pressão, sem terrorismo alimentar e sem prometer resultado
              absoluto.
            </p>
            <div className="credential-card">
              <img src={assets.bianca} alt="Bianca Gonçalves" />
              <div>
                <strong>Bianca Gonçalves</strong>
                <span>Nutricionista | CRN 27125</span>
                <span>Nutrição Comportamental | Atendimento online</span>
              </div>
            </div>
          </div>

          <div data-reveal className="proof-stack" aria-label="Provas sociais extraídas da página atual">
            <img src={assets.proofOne} alt="Depoimento sobre identificação com o comportamento alimentar" />
            <img src={assets.proofTwo} alt="Depoimento sobre culpa e mudança de percepção" />
            <img src={assets.proofThree} alt="Depoimento sobre comportamento alimentar sem culpa" />
          </div>
        </div>
      </section>

      <section id="process-section" className="section-pad process-section">
        <div className="content-wrap">
          <div data-reveal className="section-heading">
            <SectionEyebrow>Método</SectionEyebrow>
            <h2>Um processo em três etapas para sair do automático alimentar.</h2>
          </div>
          <div className="process-grid">
            {processSteps.map((step) => (
              <article data-reveal className="process-card" key={step.title}>
                <span>{step.label}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="conversion-section" className="conversion-section">
        <div className="content-wrap">
          <div data-reveal className="section-heading centered">
            <SectionEyebrow>Oferta</SectionEyebrow>
            <h2>Escolha o caminho para começar com clareza.</h2>
            <p>
              O pacote completo reúne aplicação prática, suporte e continuidade. O ebook fica
              como uma entrada essencial para começar pelo básico.
            </p>
          </div>

          <div className="offer-grid">
            <article data-reveal className="offer-card secondary-offer">
              <div className="offer-image">
                <img src={assets.ebook} alt="Ebook LeveMente" />
              </div>
              <p className="offer-label">Opção secundária</p>
              <h3>Ebook LeveMente</h3>
              <p className="offer-desc">
                Base para entender seu comportamento alimentar e começar pelo essencial.
              </p>
              <div className="price">R$9,70</div>
              <a className="outline-button" href={whatsappUrl} target="_blank" rel="noreferrer">
                Começar pelo básico
              </a>
            </article>

            <article data-reveal className="offer-card primary-offer">
              <div className="offer-badge">
                <BadgeCheck aria-hidden="true" size={18} />
                Oferta principal
              </div>
              <div className="primary-offer-grid">
                <div className="offer-image">
                  <img src={assets.package} alt="Pacote completo LeveMente" />
                </div>
                <div>
                  <p className="offer-label">Pacote completo</p>
                  <h3>LeveMente / Sair do Automático Alimentar</h3>
                  <p className="offer-desc">
                    Aplique na prática, tenha suporte e construa consistência no dia a dia.
                  </p>
                </div>
              </div>
              <ul className="feature-list">
                {packageFeatures.map((feature) => (
                  <li key={feature}>
                    <Check aria-hidden="true" size={18} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="price primary-price">R$29,70</div>
              <CtaButton />
            </article>
          </div>

          <div data-reveal className="guarantee-strip">
            <img src={assets.guarantee} alt="Selo de garantia de 7 dias" />
            <div>
              <strong>Garantia de 7 dias</strong>
              <p>
                A compra conta com garantia de satisfação de 7 dias, conforme informado na página
                atual.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer id="footer-section" className="footer-section">
        <div className="content-wrap footer-grid">
          <div>
            <a href="#hero-section" className="brand-mark footer-brand">
              <span className="brand-orb" aria-hidden="true" />
              <span>LeveMente</span>
            </a>
            <p>
              Clareza para entender o comportamento alimentar e construir constância sem culpa.
            </p>
            <p className="pending-note">Checkout final pendente. CTAs direcionam para WhatsApp.</p>
          </div>

          <div className="footer-column">
            <h2>Bianca Gonçalves</h2>
            <span>Nutricionista | CRN 27125</span>
            <span>Nutrição Comportamental</span>
            <span>Atendimento online</span>
          </div>

          <div className="footer-column">
            <h2>Canais</h2>
            <a href={links.instagram} target="_blank" rel="noreferrer">
              <Instagram aria-hidden="true" size={16} />
              Instagram
            </a>
            <a href={links.whatsapp} target="_blank" rel="noreferrer">
              <MessageCircle aria-hidden="true" size={16} />
              WhatsApp
            </a>
            <a href={links.comunidade} target="_blank" rel="noreferrer">
              Comunidade
            </a>
            <a href={links.app} target="_blank" rel="noreferrer">
              App Entenda sua fome
            </a>
            <a href={links.doctoralia} target="_blank" rel="noreferrer">
              Doctoralia
            </a>
          </div>

          <div className="footer-column">
            <h2>Confiança</h2>
            <span>
              <ShieldCheck aria-hidden="true" size={16} />
              Garantia de 7 dias
            </span>
            <span>Sem promessa absoluta de resultado</span>
            <span>Sem linguagem de dieta rígida</span>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default App;
