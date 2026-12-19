import InfoRow from '../InfoRow';

const LOCAL_MISSIONARIES = [
  { calling: 'Mission Leader', name: 'Bruce Browning' },
  { calling: 'Ward Missionary', name: 'Mandie Bentley' },
  { calling: 'Ward Missionary', name: 'Diane Ford' },
  { calling: 'Ward Missionary', name: 'Kelly Olson' },
  { calling: 'Ward Missionary', name: 'Reed Poll' },
  { calling: 'Youth Ward Missionary', name: 'Brooke Bench' },
  { calling: 'Youth Ward Missionary', name: 'Sylvie Keetch' },
  { calling: 'Youth Ward Missionary', name: 'Halley Miller' },
];

const WardMission = () => {
  return (
    <div className='activities'>
      <h2 className='activity-page-title'>Ward Mission</h2>

      <div className='activity-panels'>
        <section className='activity-panel'>
          <h3 className='info-section-header'>Local Missionaries</h3>
          {LOCAL_MISSIONARIES.map(({ calling, name }) => (
            <InfoRow key={name} label={calling} value={name} />
          ))}
        </section>

        <section className='activity-panel'>
          <h3 className='info-section-header'>Full-time Missionaries</h3>
          <InfoRow label='Missionaries' value='Elder Misseldine & Elder Jeppsen' />
          <InfoRow label='Contact' value={<a href='tel:+18016518961'>(801) 651-8961</a>} />
        </section>
      </div>
    </div>
  );
};

export default WardMission;
