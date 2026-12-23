const services = [
  {
    number: "01",
    symbol: "✳",
    title: "Impressão digital",
    description: "Agilidade para tiragens menores, materiais personalizados e prazos que pedem resposta rápida.",
  },
  {
    number: "02",
    symbol: "▤",
    title: "Offset editorial",
    description: "Consistência de cor e excelente custo por unidade em projetos de maior volume.",
  },
  {
    number: "03",
    symbol: "✦",
    title: "Acabamentos especiais",
    description: "Relevos, laminação e detalhes que convidam a olhar de perto — e tocar.",
  },
]

export function GraphicHomepage() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Oficina Gráfica, página inicial">
          <span className="brand-mark" aria-hidden="true">o</span>
          <span>OFICINA<br />GRÁFICA</span>
        </a>
        <nav className="nav-links" aria-label="Navegação principal">
          <a href="#servicos">Serviços</a>
          <a href="#sobre">Nossa oficina</a>
          <a href="#contato">Contato</a>
        </nav>
        <a className="header-cta" href="#contato">Peça um orçamento <span aria-hidden="true">↗</span></a>
      </header>

      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow">Impressão com intenção</div>
          <h1 id="hero-title">Ideias boas merecem <em>papel.</em></h1>
          <p>Da primeira prova ao último acabamento, transformamos boas ideias em impressos feitos para ficar.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#servicos">Conheça nossos serviços <span aria-hidden="true">↗</span></a>
            <a className="text-link" href="#sobre">Por que imprimir? <span aria-hidden="true">→</span></a>
          </div>
        </div>
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1400&q=85" alt="Detalhe de materiais impressos e papéis em uma composição gráfica" />
          <div className="image-note"><strong>Feito para ser sentido.</strong>Cor, textura e acabamento em cada detalhe.</div>
        </div>
      </section>

      <div className="trust-strip" aria-label="Diferenciais da oficina">
        <div className="trust-inner">
          <span className="trust-label">Do arquivo ao impresso</span>
          <div className="trust-item"><span aria-hidden="true">✳</span> Atenção em cada detalhe</div>
          <div className="trust-item"><span aria-hidden="true">↗</span> Produção sob medida</div>
          <div className="trust-item"><span aria-hidden="true">✦</span> Acabamento cuidadoso</div>
        </div>
      </div>

      <section className="section" id="servicos" aria-labelledby="services-title">
        <div className="section-heading">
          <div>
            <div className="eyebrow">O que fazemos</div>
            <h2 id="services-title">O seu projeto, impresso do seu jeito.</h2>
          </div>
          <p>Uma boa impressão começa entendendo o que você quer comunicar. A gente cuida do resto.</p>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-top">
                <span className="service-index font-mono">{service.number} / 03</span>
                <span className="service-icon" aria-hidden="true">{service.symbol}</span>
              </div>
              <div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
              <a className="service-arrow" href="#contato" aria-label={`Peça um orçamento para ${service.title}`}>↗</a>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="sobre" aria-labelledby="feature-title">
        <div className="feature">
          <div className="feature-image">
            <img src="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=85" alt="Caderno aberto sobre uma mesa de trabalho, pronto para receber ideias" loading="lazy" />
          </div>
          <div className="feature-copy">
            <div className="eyebrow">Uma oficina de ideias</div>
            <h2 id="feature-title">Mais do que tinta no papel.</h2>
            <p>Acreditamos no que acontece quando uma ideia sai da tela e ganha forma. Por isso, acompanhamos cada etapa com cuidado — do papel escolhido ao último corte.</p>
            <a className="text-link" href="#contato">Vamos conversar <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <section className="section contact" id="contato" aria-labelledby="contact-title">
        <div>
          <div className="eyebrow">Vamos tirar do papel?</div>
          <h2 id="contact-title">Conte pra gente o que você imaginou.</h2>
          <p className="contact-copy">Fale sobre o seu projeto e nossa equipe ajuda você a encontrar o formato, o papel e o acabamento certos.</p>
          <a className="button-primary" href="mailto:orcamentos@oficinagrafica.com.br?subject=Pedido%20de%20or%C3%A7amento">Solicitar orçamento <span aria-hidden="true">↗</span></a>
        </div>
        <div className="contact-details">
          <div className="contact-row">
            <span>Escreva para nós</span>
            <a href="mailto:orcamentos@oficinagrafica.com.br">orcamentos@oficinagrafica.com.br</a>
          </div>
          <div className="contact-row">
            <span>Atendimento</span>
            <p>Segunda a sexta, das 9h às 18h</p>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-inner">
          <a className="brand" href="#inicio"><span className="brand-mark" aria-hidden="true">o</span><span>OFICINA<br />GRÁFICA</span></a>
          <span className="footer-motto">Ideias boas merecem papel.</span>
          <p>© {new Date().getFullYear()} Oficina Gráfica. Feito com cuidado.</p>
        </div>
      </footer>
    </main>
  )
}
