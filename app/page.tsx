export default function HomePage() {
  return (
    <main className="app-shell">
      <section className="hero-card">
        <p className="eyebrow">Component Driven Development</p>
        <h1>Storybook is wired for isolated UI work.</h1>
        <p className="lede">
          Use the Storybook dashboard to explore button states, dark mode, and core UI atoms without
          touching the main runtime.
        </p>
        <div className="hero-grid">
          <div className="hero-panel">
            <span className="panel-label">Phase 1</span>
            <strong>Base architecture</strong>
            <p>Standalone stories for three reusable components.</p>
          </div>
          <div className="hero-panel">
            <span className="panel-label">Phase 2</span>
            <strong>State + theme controls</strong>
            <p>Args-based variants and a built-in dark mode toggle.</p>
          </div>
          <div className="hero-panel">
            <span className="panel-label">Phase 3</span>
            <strong>Static build</strong>
            <p>Storybook compiles to a deployable static site.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
