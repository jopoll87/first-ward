import InfoRow from '../InfoRow';
import {
  PRIESTSQUORUMPRESIDENCY,
  TEACHERSQUORUMPRESIDENCY,
  DEACONSQUORUMPRESIDENCY,
} from '../../data/YouthData';

const sectionGroups = [
  {
    id: 'priests-quorum-presidency',
    title: 'Priests Quorum Presidency',
    items: PRIESTSQUORUMPRESIDENCY,
  },
  {
    id: 'teachers-quorum-presidency',
    title: 'Teachers Quorum Presidency',
    items: TEACHERSQUORUMPRESIDENCY,
  },
  {
    id: 'deacons-quorum-presidency',
    title: 'Deacons Quorum Presidency',
    items: DEACONSQUORUMPRESIDENCY,
  },
];

const AaronicPriesthood = () => {
  return (
    <div className='activities'>
      <h2 className='activity-page-title'>Aaronic Priesthood</h2>

      <div className='activity-panels'>
        {sectionGroups.map(({ id, title, items }) => (
          <section className='activity-panel' key={id}>
            <h3 className='info-section-header'>{title}</h3>
            {items.map(({ id: itemId, calling, name }) => (
              <InfoRow key={itemId} label={calling} value={name} />
            ))}
          </section>
        ))}

        <section className='activity-panel'>
          <h3 className='info-section-header'>Meeting Info</h3>
          <InfoRow
            label='Mission Prep'
            value='Every Sunday, 3:30 PM at the Stake Center'
          />
        </section>

        <section className='activity-panel activity-panel--compact'>
          <h3 className='info-section-header'>Upcoming Activities</h3>
          <InfoRow
            label='Activities'
            value='TBD'
            className='info-row--compact'
          />
        </section>
      </div>
    </div>
  );
};

export default AaronicPriesthood;
