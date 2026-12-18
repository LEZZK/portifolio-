import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, ArrowRight, Code2, MonitorSmartphone, Zap, Menu, Github, Linkedin, Mail, MessageCircle, Sparkles, MousePointer2 } from 'lucide-react';
import './style.css';

const projects = [
  {
    number: '01', name: 'Rancho do Cabeça', type: 'SITE INSTITUCIONAL · GASTRONOMIA',
    description: 'Uma experiência digital para apresentar o rancho, destacar a experiência do churrasco e facilitar reservas pelo WhatsApp.',
    url: 'https://ranchosul-x2e7.vercel.app/', tag: 'Institucional', visual: 'rancho', action: 'Visitar projeto'
  },
  {
    number: '02', name: 'Teodor Distribuidor', type: 'SITE COMERCIAL · DISTRIBUIÇÃO',
    description: 'Presença digital para uma distribuidora, com foco em apresentar a empresa e aproximar a marca de seus clientes.',
    url: 'https://teodordistribuidor.com.br/', tag: 'Comercial', visual: 'teodor', action: 'Visitar projeto'
  }
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const close = () => setMenuOpen(false);
  return <>
    <div className="noise" />
    <header className="nav wrap">
      <a className="brand" href="#inicio" onClick={close}><span className="brand-mark">L<span>.</span></span><span>LEONARDO<small>WEB DEVELOPER</small></span></a>
      <button className="menu-toggle" aria-label="Abrir menu" onClick={() => setMenuOpen(!menuOpen)}><Menu size={21}/></button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        <a href="#inicio" onClick={close}>Início</a><a href="#sobre" onClick={close}>Sobre</a><a href="#projetos" onClick={close}>Projetos</a><a href="#contato" onClick={close} className="nav-cta">Vamos conversar <ArrowUpRight size={15}/></a>
      </nav>
    </header>

    <main>
      <section className="hero wrap" id="inicio">
        <div className="hero-grid" />
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"/> DISPONÍVEL PARA NOVOS PROJETOS</div>
          <h1>Ideias que viram<br/><span className="gradient-text">experiências digitais.</span></h1>
          <p className="hero-sub">Desenvolvo sites modernos, responsivos e pensados para fortalecer marcas e transformar visitantes em clientes.</p>
          <div className="hero-actions"><a className="button primary" href="#projetos">Explorar projetos <ArrowUpRight size={17}/></a><a className="text-link" href="#sobre">Conheça meu trabalho <ArrowRight size={16}/></a></div>
          <div className="hero-meta"><span><i>01</i> DESIGN & DESENVOLVIMENTO</span><span><i>02</i> EXPERIÊNCIAS RESPONSIVAS</span></div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orb orb-one"/><div className="orb orb-two"/>
          <div className="code-window"><div className="window-top"><div className="window-dots"><b/><b/><b/></div><span>digital_experience.jsx</span><span className="window-live">LIVE</span></div>
            <div className="code-content"><div className="code-line muted">01&nbsp; <span>const</span> <b>experience</b> = {'{'}</div><div className="code-line indent">02&nbsp; <em>design</em>: <strong>'intencional'</strong>,</div><div className="code-line indent">03&nbsp; <em>performance</em>: <strong>'rápida'</strong>,</div><div className="code-line indent">04&nbsp; <em>responsive</em>: <strong>true</strong>,</div><div className="code-line">05&nbsp; {'}'};</div><div className="code-gap"/><div className="code-line muted">06&nbsp; <span>build</span>(experience);</div><div className="code-line output"><span className="pulse">▌</span> resultado: sua marca em destaque.</div></div>
          </div>
          <div className="floating-card"><span className="float-icon"><Code2 size={17}/></span><div><b>Do conceito ao código</b><small>Detalhe em cada etapa</small></div><Sparkles className="spark" size={16}/></div>
          <div className="hero-index">PORTFÓLIO / 2026</div>
        </div>
        <a href="#projetos" className="scroll-cue"><span/> ROLE PARA EXPLORAR</a>
      </section>

      <section className="intro-band"><div className="wrap band-inner"><span>CRIATIVIDADE</span><b>×</b><span>TECNOLOGIA</span><b>×</b><span>RESULTADO</span><div className="band-line"/></div></section>

      <section className="about wrap section" id="sobre">
        <div className="section-kicker"><span>01 / SOBRE MIM</span><span className="kicker-line"/></div>
        <div className="about-grid"><h2>Mais do que um site.<br/><span className="muted-title">Uma presença digital<br/>que faz sentido.</span></h2><div className="about-copy"><p>Sou Leonardo, desenvolvedor web interessado em unir tecnologia, design e boas experiências. Meu objetivo é criar soluções digitais que comuniquem bem a essência de cada negócio.</p><p>Gosto de transformar ideias em páginas funcionais, com visual marcante, navegação intuitiva e atenção aos detalhes em diferentes telas.</p><a className="inline-link" href="#contato">Tem um projeto em mente? <ArrowUpRight size={16}/></a></div></div>
        <div className="skills"><div><Code2/><b>Desenvolvimento web</b><span>Estrutura e funcionalidade</span></div><div><MonitorSmartphone/><b>Design responsivo</b><span>Experiência em qualquer tela</span></div><div><Zap/><b>Performance</b><span>Leveza e navegação fluida</span></div></div>
      </section>

      <section className="projects section" id="projetos"><div className="wrap"><div className="section-kicker"><span>02 / TRABALHOS SELECIONADOS</span><span className="kicker-line"/><span className="count">02 PROJETOS</span></div><div className="projects-heading"><h2>Projetos que<br/><span className="muted-title">saíram do papel.</span></h2><p>Cada projeto tem um objetivo, uma identidade e uma história. Aqui estão alguns trabalhos que desenvolvi.</p></div>
          <div className="project-list">{projects.map(p => <article className="project-card" key={p.number}><div className={'project-preview '+p.visual}><div className="preview-browser"><div className="browser-bar"><span/><span/><span/><i>{p.visual === 'rancho' ? 'ranchodocabeca.com.br' : 'https://teodor-distribuidor.vercel.app'}</i></div>{p.visual === 'rancho' ? <div className="rancho-preview"><small>TRADIÇÃO • BRASA • SABOR</small><strong>CHURRASCO<br/>É AQUI NO<br/><em>RANCHO.</em></strong><span>CARNE NA BRASA, MESA CHEIA.</span><div className="preview-pill">RESERVE SUA MESA ↗</div></div> : <div className="teodor-preview"><small>TEODOR DISTRIBUIDOR</small><strong>CONEXÕES QUE<br/><em>ABASTECEM</em><br/>NEGÓCIOS.</strong><span>QUALIDADE E CONFIANÇA EM CADA ENTREGA.</span><div className="preview-pill">CONHEÇA A EMPRESA ↗</div></div>}</div><div className="preview-caption"><span>WEBSITE PREVIEW</span><span>↗ {p.tag.toUpperCase()}</span></div></div><div className="project-info"><div className="project-top"><span>{p.number} / {p.type}</span><ArrowUpRight size={20}/></div><h3>{p.name}</h3><p>{p.description}</p><a className="project-link" href={p.url} target="_blank" rel="noreferrer">{p.action} <ArrowUpRight size={16}/></a></div></article>)}</div>
        </div></section>

      <section className="contact wrap section" id="contato"><div className="contact-panel"><div className="contact-glow"/><div className="section-kicker"><span>03 / CONTATO</span><span className="kicker-line"/></div><div className="contact-content"><div><span className="eyebrow">SEU PRÓXIMO PROJETO COMEÇA AQUI</span><h2>Vamos criar algo<br/><span className="gradient-text">incrível juntos?</span></h2><p>Me conte sua ideia. Vamos conversar sobre como levar seu negócio para o digital.</p></div><a className="button primary contact-button" href="https://wa.me/" target="_blank" rel="noreferrer"><MessageCircle size={18}/> Falar pelo WhatsApp <ArrowUpRight size={17}/></a></div></div></section>
    </main>
    <footer className="footer wrap"><a className="brand" href="#inicio"><span className="brand-mark">L<span>.</span></span><span>LEONARDO<small>WEB DEVELOPER</small></span></a><span>© 2026 LEONARDO. FEITO COM INTENÇÃO.</span><a href="#inicio" className="back-top">VOLTAR AO TOPO ↑</a></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
