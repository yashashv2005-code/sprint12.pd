export default function HomePage() {
  return (
    <main className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <section className="intro-shell">
        <div className="intro-copy glass-panel">
          <p className="eyebrow">Sprint 12 Design System</p>
          <h1>Introductory UI for component-driven development.</h1>
          <p className="lede">
            This workspace is built around isolated components, theme previews, and a liquidmorphism
            base that keeps the interface soft, layered, and focused on the UI itself.
          </p>

          <div className="cta-row">
            <a className="cta primary" href="/">
              Explore the shell
            </a>
            <a className="cta secondary" href="/">
              Review the story set
            </a>
          </div>
        </div>

        <div className="intro-grid">
          <article className="glass-panel stat-card">
            <span className="panel-label">01</span>
            <strong>Isolated stories</strong>
            <p>Three core components are ready for visual and state-driven iteration.</p>
          </article>

          <article className="glass-panel stat-card">
            <span className="panel-label">02</span>
            <strong>Dark mode preview</strong>
            <p>The Storybook toolbar toggles theme without involving the app runtime.</p>
          </article>

          <article className="glass-panel stat-card wide-card">
            <span className="panel-label">03</span>
            <strong>Liquidmorphism base UI</strong>
            <p>
              Frosted surfaces, layered gradients, and blurred highlights keep the landing page soft
              and modern while staying readable.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
