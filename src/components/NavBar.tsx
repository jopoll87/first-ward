import React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ACTIVITY_ROUTES } from '../routes';

const NavBar = () => {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [dropdownOpen, setDropdownOpen] = React.useState(false);
  const location = useLocation();
  const dropdownRef = React.useRef<HTMLLIElement>(null);

  // Close menus whenever the page changes
  React.useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  // Close the dropdown when clicking outside it or pressing Escape
  React.useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  // Only open on hover for devices with a real mouse; on touch screens a tap
  // fires mouseenter followed by click, which would open then immediately close.
  const canHover = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const activitiesActive = location.pathname.startsWith('/activities');

  return (
    <nav className='navbar' aria-label='Main navigation'>
      <div className='navbar-inner'>
        <Link to='/' className='navbar-brand'>
          South Weber 1st Ward
        </Link>

        <button
          className='navbar-toggle'
          aria-expanded={menuOpen}
          aria-controls='navbar-menu'
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen(o => !o)}
        >
          <span />
          <span />
          <span />
        </button>

        <ul id='navbar-menu' className={`navbar-menu${menuOpen ? ' open' : ''}`}>
          <li>
            <NavLink to='/' end>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to='/info'>General Info</NavLink>
          </li>
          <li>
            <NavLink to='/program'>Sacrament Program</NavLink>
          </li>
          <li
            ref={dropdownRef}
            className={`navbar-dropdown${dropdownOpen ? ' open' : ''}`}
            onMouseEnter={() => canHover() && setDropdownOpen(true)}
            onMouseLeave={() => canHover() && setDropdownOpen(false)}
          >
            <button
              className={`navbar-dropdown-toggle${activitiesActive ? ' active' : ''}`}
              aria-expanded={dropdownOpen}
              aria-haspopup='true'
              onClick={() => setDropdownOpen(o => !o)}
            >
              Activities <span className='caret' aria-hidden='true'>▾</span>
            </button>
            <ul className='navbar-dropdown-menu'>
              {ACTIVITY_ROUTES.map(({ path, label }) => (
                <li key={path}>
                  <NavLink to={`/activities/${path}`}>{label}</NavLink>
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default NavBar;
