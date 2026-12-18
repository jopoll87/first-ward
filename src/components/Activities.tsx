import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { ACTIVITY_ROUTES } from '../routes';

const Activities = () => {
  const location = useLocation();
  const isIndex = location.pathname.replace(/\/$/, '') === '/activities';

  return (
    <div className='info'>
      <h2>Upcoming Activities</h2>
      <hr />
      <nav className='activity-nav' aria-label='Ward organizations'>
        {ACTIVITY_ROUTES.map(({ path, label }) => (
          <NavLink key={path} to={path}>
            {label}
          </NavLink>
        ))}
      </nav>
      {isIndex ? (
        <p className='activities-subtitle activities-empty'>
          Select an organization above to see its leaders and upcoming activities.
        </p>
      ) : (
        <Outlet />
      )}
    </div>
  );
};

export default Activities;
