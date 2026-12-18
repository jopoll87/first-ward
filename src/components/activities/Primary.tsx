import InfoRow from '../InfoRow';
import { PRIMARYCLASSES, PrimaryClassType, PRIMARYPRESIDENCY } from '../../data/PrimaryData';

const Primary = () => {
  return (
    <>
      <div className='activities'>
        <h2 className='activity-page-title'>Primary</h2>

        <div className='activity-panels'>
          <section className='activity-panel'>
            <h3 className='info-section-header'>Presidency</h3>
            {PRIMARYPRESIDENCY.map(({ id, calling, name }) => (
              <InfoRow key={id} label={calling} value={name} />
            ))}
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

      <div className='activity-schedule'>
        <h3 className='info-section-header'>Primary Classes</h3>
        <table className='data-table'>
          <thead>
            <tr>
              <th>Class</th>
              <th>Teachers</th>
              <th>Classroom</th>
            </tr>
          </thead>
          <tbody>
            {PRIMARYCLASSES.map((course: PrimaryClassType) => (
              <tr key={course.id}>
                <td data-label='Class' className='data-table-title'>{course.course}</td>
                <td data-label='Teachers'>{course.teachers}</td>
                <td data-label='Classroom'>{course.classroom}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Primary;
