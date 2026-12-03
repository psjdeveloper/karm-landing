
const Hero = () => {
  const features = [
    {
      title: "One-command Launch",
      text: "Open all your saved work websites instantly using a single command: karm.",
      icon: "⚡"
    },
    {
      title: "Custom Workspace",
      text: "Configure your preferred websites once and update them anytime with karm setup.",
      icon: "🛠️"
    },
    {
      title: "Local Configuration",
      text: "Your workspace settings stay on your computer. No cloud storage required.",
      icon: "💻"
    },
    {
      title: "No Account Required",
      text: "No login, registration or online account. Just install and get started.",
      icon: "🔒"
    },
    {
      title: "Lightweight",
      text: "A simple and lightweight command-line utility built with Python.",
      icon: "🚀"
    },
    {
      title: "Windows PATH Integration",
      text: "Run KARM directly from PowerShell without navigating to its installation folder.",
      icon: "⌨️"
    }
  ];

  return (
    <div className="container py-5">

      {/* Hero Section */}
      <section className="text-center py-5">
        <span className="badge bg-primary mb-3">
          Lightweight Windows CLI Utility
        </span>

        <h1 className="display-2 fw-bold">
          Meet <span className="text-primary">KARM.</span>
        </h1>

        <h2 className="h3 text-secondary mb-3">
          Set it once. Get to work.
        </h2>

        <p className="lead mx-auto mb-4" style={{ maxWidth: "650px" }}>
          Launch your regular work websites with a single command.
          Configure your workspace once and let KARM handle the rest.
        </p>

        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <a
            href="https://github.com/psjdeveloper/karm/releases/tag/v1.0.0"
            className="btn btn-primary btn-lg"
          >
            Download KARM
          </a>

          <a
            href="https://github.com/psjdeveloper/karm"
            className="btn btn-outline-dark btn-lg"
          >
            View on GitHub
          </a>
        </div>

        <div className="bg-dark text-light rounded-3 p-3 mt-5 mx-auto text-start"
          style={{ maxWidth: "550px" }}>
          <div className="text-secondary small mb-2">
            POWERSHELL
          </div>
          <code className="text-success fs-5">PS&gt; karm</code>
          <p className="text-secondary small mt-2 mb-0">
            Your workspace. One command away.
          </p>
        </div>
      </section>

      <hr className="my-5" />

      {/* Features Section */}
      <section className="py-4" id = "features">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Everything you need. Nothing you don't.</h2>
          <p className="text-secondary">
            Simple features designed for a faster workflow.
          </p>
        </div>

        <div className="row g-4">
          {features.map((feature, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body p-4">
                  <div className="fs-2 mb-3">{feature.icon}</div>
                  <h5 className="card-title fw-bold">
                    {feature.title}
                  </h5>
                  <p className="card-text text-secondary">
                    {feature.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className="my-5" />

      {/* Installation Section */}
      <section className="py-4 text-center" id = "installation">
        <h2 className="fw-bold mb-3"> Get started with KARM.</h2>
        <p className="text-secondary">
          Install KARM directly from PowerShell.
        </p>

        <div className="bg-dark rounded-3 p-3 mx-auto text-start"
          style={{ maxWidth: "750px" }}>
          <code className="text-success text-break">
            irm https://raw.githubusercontent.com/psjdeveloper/karm/refs/heads/main/install.ps1 | iex
          </code>
        </div>

        <p className="small text-secondary mt-3">
          Requires Windows and PowerShell.
        </p>
      </section>

      {/* Commands Section */}
      <section className="py-4" id = "usage">
        <h2 className="fw-bold text-center mb-4">Simple commands. Simple workflow.</h2>

        <div className="row g-3">
          {[
            ["karm", "Launch your configured workspace."],
            ["karm setup", "Configure or update your websites."],
            ["karm open", "Explicitly launch your saved workspace."]
          ].map(([command, description]) => (
            <div className="col-md-4" key={command}>
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body">
                  <code className="fs-5 text-primary">{command}</code>
                  <p className="text-secondary mt-2 mb-0">
                    {description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center border-top mt-5 pt-4">
        <h4 className="fw-bold">KARM</h4>
        <p className="text-secondary">
          Set it once. Get to work.
        </p>

        <a href="https://github.com/psjdeveloper/karm"
          className="text-decoration-none">
          GitHub Repository
        </a>

        <p className="small text-secondary mt-3">
          Built by Prasoon · KARM v1.0.0
        </p>
      </footer>

    </div>
  );
};

export default Hero;
