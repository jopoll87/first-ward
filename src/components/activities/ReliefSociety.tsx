import InfoRow from '../InfoRow';
import GeneralConference from './GeneralConference';
import { RELIEFSOCIETYPRESIDENCY } from '../../data/AdultData';

const ReliefSociety = () => {
  return (
    <div className='activities'>
      <h2>Relief Society</h2>

      <h3 className='info-section-header'>Presidency</h3>
      {RELIEFSOCIETYPRESIDENCY.map(({ id, calling, name }) => (
        <InfoRow key={id} label={calling} value={name} />
      ))}

      <h3 className='info-section-header'>Meeting Info</h3>
      <InfoRow label='Class Time' value='10:05 AM – 10:30 AM' />
      <InfoRow label='Location' value='Relief Society Room' />

      <p className='activity-note'>Please note that some weeks have 2 talks assigned for discussion.</p>

      <h3 className='info-section-header'>Lesson Schedule</h3>
      <GeneralConference />
    </div>
  );
};

export default ReliefSociety;