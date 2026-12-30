import './style.css';

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <main>
    <p class="eyebrow">ANTBOX · PRODUCT INTERN ASSIGNMENT</p>
    <h1>TrustDesk AI</h1>
    <p class="intro">A proposed assistant for clear, policy-grounded customer support.</p>
    <section aria-labelledby="status-title">
      <span class="badge">Project scaffold</span>
      <h2 id="status-title">The foundation is ready.</h2>
      <p>Research, competitor testing, and prototype design are the next steps.
      This starter does not yet generate recommendations or process customer requests.</p>
      <ol>
        <li>Collect and document user research.</li>
        <li>Test ChatGPT and Claude with shared support scenarios.</li>
        <li>Define the product workflow and build the prototype.</li>
      </ol>
    </section>
    <footer>Assignment documents and evidence folders are available in the project repository.</footer>
  </main>
`;
