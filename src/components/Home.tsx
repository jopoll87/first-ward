import { Link } from 'react-router-dom';
import Header from './Header';

const Home = () => {
  return (
    <>
      <Header />
      <div className='home-cards'>
        <Link to='/info' className='home-card'>
          <h2>General Info</h2>
          <p>Bishopric, meeting times, and second hour classes.</p>
        </Link>
        <Link to='/program' className='home-card'>
          <h2>Sacrament Program</h2>
          <p>Speakers, hymns, and prayers for upcoming Sundays.</p>
        </Link>
        <Link to='/activities' className='home-card'>
          <h2>Activities</h2>
          <p>News and schedules from each ward organization.</p>
        </Link>
      </div>
    </>
  );
};

export default Home;
