import InfoRow from '../InfoRow';
import SSTeachingSchedule from './SSTeachingSchedule';
import { SUNDAYSCHOOLPRESIDENCY } from '../../data/SundaySchoolData';

const SundaySchool = () => {
  const comeFollowMe =
    'https://www.churchofjesuschrist.org/study/come-follow-me?lang=eng';

  return (
    <div className='activities'>
      <h2>Sunday School</h2>

      <h3 className='info-section-header'>Presidency</h3>
      {SUNDAYSCHOOLPRESIDENCY.map(({ id, calling, name }) => (
        <InfoRow key={id} label={calling} value={name} />
      ))}

      <h3 className='info-section-header'>Meeting Info</h3>
      <InfoRow label='Class Time' value='9:35 AM – 10:00 AM' />

      <p className='activity-note'>
        Lesson resources can be found at the{' '}
        <a href={comeFollowMe} target='_blank' rel='noopener noreferrer'>
          Come Follow Me
        </a>{' '}
        webpage. Direct links to weekly lessons are available in the Teaching
        Schedule.
      </p>

      <h3 className='info-section-header'>Teaching Schedule</h3>
      <SSTeachingSchedule />
    </div>
  );
};

export default SundaySchool;
