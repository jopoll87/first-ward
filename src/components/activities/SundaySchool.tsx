import InfoRow from '../InfoRow';
import SSTeachingSchedule from './SSTeachingSchedule';
import { SUNDAYSCHOOLPRESIDENCY } from '../../data/SundaySchoolData';

const SundaySchool = () => {
  const comeFollowMe =
    'https://www.churchofjesuschrist.org/study/come-follow-me?lang=eng';

  return (
    <>
      <div className='activities'>
        <h2 className='activity-page-title'>Sunday School</h2>

        <div className='activity-panels'>
          <section className='activity-panel'>
            <h3 className='info-section-header'>Presidency</h3>
            {SUNDAYSCHOOLPRESIDENCY.map(({ id, calling, name }) => (
              <InfoRow key={id} label={calling} value={name} />
            ))}
          </section>

          <section className='activity-panel'>
            <h3 className='info-section-header'>Meeting Info</h3>
            <InfoRow label='Class Time' value='9:35 AM – 10:00 AM' />
            <p className='activity-note'>
              Lesson resources can be found at the{' '}
              <a href={comeFollowMe} target='_blank' rel='noopener noreferrer'>
                Come Follow Me
              </a>{' '}
              webpage. Direct links to weekly lessons are available in the
              Teaching Schedule below.
            </p>
          </section>
        </div>
      </div>

      <SSTeachingSchedule />
    </>
  );
};

export default SundaySchool;
