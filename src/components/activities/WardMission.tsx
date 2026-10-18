import InfoRow from '../InfoRow';

const WardMission = () => {
  return (
    <div className='activities'>
      <h2>Ward Mission</h2>

      <h3 className='info-section-header'>Local Missionaries</h3>
      <InfoRow label='Mission Leader' value='Bruce Browning' />
      <InfoRow label='Ward Missionary' value='Mandie Bentley' />
      <InfoRow label='Ward Missionary' value='Diane Ford' />
      <InfoRow label='Ward Missionary' value='Kelly Olson' />
      <InfoRow label='Ward Missionary' value='Reed Poll' />
      <InfoRow label='Youth Ward Missionary' value='Brooke Bench' />
      <InfoRow label='Youth Ward Missionary' value='Sylvie Keetch' />
      <InfoRow label='Youth Ward Missionary' value='Halley Miller' />

      <h3 className='info-section-header'>Fulltime Missionaries</h3>
      <InfoRow label='Missionaries' value='Elder Misseldine & Elder Jeppsen' />
      <InfoRow label='Contact' value='(801) 651-8961' />
    </div>
  );
};

export default WardMission;
