import InfoRow from '../InfoRow';
import GeneralConference from './GeneralConference';
import { RELIEFSOCIETYPRESIDENCY } from '../../data/AdultData';

const ReliefSociety = () => {
  return (
    <>
      <div className='activities'>
        <h2 className='activity-page-title'>Relief Society</h2>

        <div className='activity-panels'>
          <section className='activity-panel'>
            <h3 className='info-section-header'>Presidency</h3>
            {RELIEFSOCIETYPRESIDENCY.map(({ id, calling, name }) => (
              <InfoRow key={id} label={calling} value={name} />
            ))}
          </section>

          <section className='activity-panel'>
            <h3 className='info-section-header'>Meeting Info</h3>
            <InfoRow label='Class Time' value='10:05 AM – 10:30 AM' />
            <InfoRow label='Location' value='Relief Society Room' />
            {/* <p className='activity-note'>
              Please note that some weeks have 2 talks assigned for discussion.
            </p> */}
          </section>
        </div>
      </div>

      <div className='activity-schedule'>
        <h3 className='info-section-header'>Lesson Schedule</h3>
        <GeneralConference />
      </div>
    </>
  );
};

export default ReliefSociety;
