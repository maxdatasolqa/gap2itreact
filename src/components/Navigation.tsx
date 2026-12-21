import menu from '../config/menu.config.json';

export default function Navigation() {
  const currentPath = window.location.pathname;

  return (
    <ul className="navbar-nav align-items-md-center gap-md-1 ms-auto">
      {menu.main.map((item) => {
        const isActive = currentPath === item.path;
        const isButton = 'style' in item && item.style === 'button';

        return (
          <li
            className={isButton ? 'nav-item ms-2' : 'nav-item'}
            key={item.path}
          >
            <a
              href={item.path}
              className={
                isButton
                  ? 'btn-brand'
                  : `nav-link px-3${isActive ? ' fw-bold' : ''}`
              }
              aria-current={isActive ? 'page' : undefined}
            >
              {item.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}