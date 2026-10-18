import InfoRow from '../InfoRow';
import { Table } from 'semantic-ui-react';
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

      <div className='general-conference mt-large' style={{ overflowX: 'auto' }}>
        <Table celled basic='very'>
          <Table.Header>
            <Table.Row>
              <Table.HeaderCell colSpan={3}>Primary Classes</Table.HeaderCell>
            </Table.Row>
            <Table.Row>
              <Table.HeaderCell>Class</Table.HeaderCell>
              <Table.HeaderCell>Teachers</Table.HeaderCell>
              <Table.HeaderCell>Classroom</Table.HeaderCell>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {PRIMARYCLASSES.map((course: PrimaryClassType) => (
              <Table.Row key={course.id}>
                <Table.Cell>{course.course}</Table.Cell>
                <Table.Cell>{course.teachers}</Table.Cell>
                <Table.Cell>{course.classroom}</Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
      </div>
    </>
  );
};

export default Primary;
