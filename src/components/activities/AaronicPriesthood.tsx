import InfoRow from '../InfoRow';

const AaronicPriesthood = () => {
  return (
    <div className='activities'>
      <h2 className='activity-page-title'>Aaronic Priesthood</h2>

      <div className='activity-panels'>
        <section className='activity-panel'>
          <h3 className='info-section-header'>Meeting Info</h3>
          <InfoRow label='Mission Prep' value='Every Sunday, 3:30 PM at the Stake Center' />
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
