import Navigation from './Navigation';

export default function Header() {
  return (

    <header>
        <a className="skip-link" href="#main">
            Skip to content
        </a>
    <nav className="navbar navbar-expand-md navbar-custom fixed-top"
     aria-label="Main navigation">

        <div className="container-wide d-flex align-items-center justify-content-between w-100">
          <a className="navbar-brand me-4" href="/">
            GAP2IT
          </a>

          <button
            className="navbar-toggler border-0 ms-auto"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNav"
            aria-controls="mainNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div
            className="collapse navbar-collapse flex-grow-0"
            id="mainNav"
          >
            <Navigation />
          </div>
        </div>
      </nav>

    </header>
  );
}
