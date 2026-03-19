import { Link, NavLink } from 'react-router-dom';
import { navigationItems } from '../../data/navigation';

export default function SiteNavbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light px-3">
      <Link className="navbar-brand" to="/">
        <img src="/assets/images/logo.png" alt="Logo" />
      </Link>
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#siteNavbar"
        aria-controls="siteNavbar"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="siteNavbar">
        <ul className="navbar-nav ms-auto">
          {navigationItems.map((item) => (
            <li className="nav-item" key={item.path}>
              <NavLink
                className={({ isActive }) =>
                  `nav-link${isActive ? ' active' : ''}`
                }
                end={item.path === '/'}
                to={item.path}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
