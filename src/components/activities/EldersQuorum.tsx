import InfoRow from '../InfoRow';
import GeneralConference from './GeneralConference';
import { ELDERSQUORUMPRESIDENCY } from '../../data/AdultData';

const EldersQuorum = () => {
  return (
    <div className='activities'>
      <h2>Elders Quorum</h2>

      <h3 className='info-section-header'>Presidency</h3>
      {ELDERSQUORUMPRESIDENCY.map(({ id, calling, name }) => (
        <InfoRow key={id} label={calling} value={name} />
      ))}

      <h3 className='info-section-header'>Meeting Info</h3>
      <InfoRow label='Class Time' value='10:05 AM – 10:30 AM' />
      <InfoRow label='Location' value='Stage' />

      <p className='activity-note'>Please note that some weeks have 2 talks assigned for discussion.</p>

      <h3 className='info-section-header'>Lesson Schedule</h3>
      <div className='conference-center'>
        <GeneralConference />
      </div>
    </div>
  );
};

export default EldersQuorum;
