import InfoRow from '../InfoRow';
import {
  YOUNGWOMENSPRESIDENCY,
  GATHERERSOFLIGHT,
  MESSENGERSOFHOPE,
  BUILDERSOFFAITH,
} from '../../data/YouthData';

const sectionGroups = [
  { id: 'presidency', title: 'Presidency', items: YOUNGWOMENSPRESIDENCY },
  {
    id: 'gatherers-of-light',
    title: 'Gatherers of Light',
    items: GATHERERSOFLIGHT,
  },
  {
    id: 'messengers-of-hope',
    title: 'Messengers of Hope',
    items: MESSENGERSOFHOPE,
  },
  {
    id: 'builders-of-faith',
    title: 'Builders of Faith',
    items: BUILDERSOFFAITH,
  },
];

const YoungWomen = () => {
  return (
    <div className='activities'>
      <h2 className='activity-page-title'>Young Women</h2>

      <div className='activity-panels'>
        {sectionGroups.map(({ id, title, items }) => (
          <section className='activity-panel' key={id}>
            <h3 className='info-section-header'>{title}</h3>
            {items.map(({ id: itemId, calling, name }) => (
              <InfoRow key={itemId} label={calling} value={name} />
            ))}
          </section>
        ))}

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

export default YoungWomen;
