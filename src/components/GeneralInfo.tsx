import { BISHOPRIC } from '../data/AdultData';
import InfoRow from './InfoRow';

const GeneralInfo = () => {
  return (
    <div className='info'>
      <h2 className='general-info-title'>1st Ward General Info</h2>

      <section className='info-panel'>
        <h3 className='info-section-header'>Bishopric</h3>
        {BISHOPRIC.map(({ id, calling, name }) => (
          <InfoRow key={id} label={calling} value={name} />
        ))}
      </section>

      <div className='info-divider'>Meeting Schedule</div>

      <section className='info-panel'>
        <h3 className='info-section-header'>Sunday Meetings</h3>
        <InfoRow label='Sacrament Meeting' value='8:30 AM – 9:30 AM' />
        <InfoRow label='Second Hour' value='9:35 AM – 10:30 AM' />
      </section>

      <section className='info-panel'>
        <h3 className='info-section-header'>Second Hour Classes</h3>
        <InfoRow label='Every Sunday' value='Primary' />
        <InfoRow label='9:35 AM – 10:00 AM' value='Sunday School' />
        <InfoRow
          label='10:05 AM – 10:30 AM'
          value={
            <>
              Priesthood, Relief Society &amp; Youth
            </>
          }
        />
        <InfoRow label='5th Sundays' value='Special Meetings' />
      </section>
    </div>
  );
};

export default GeneralInfo;
