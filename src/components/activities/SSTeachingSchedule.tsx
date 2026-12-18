import { ExternalLinkIcon } from '../Icons';
import {
  ADULTTEACHINGSCHEDULE,
  AdultSundaySchoolTeachingType,
  YOUTHTEACHING,
  YouthSundaySchoolTeachingType,
} from '../../data/SundaySchoolData';

const getCurrentWeekId = (): number => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (const week of ADULTTEACHINGSCHEDULE) {
    const weekDate = new Date(`${week.date}, 2026`);
    if (weekDate >= today) return week.id;
  }
  return ADULTTEACHINGSCHEDULE[ADULTTEACHINGSCHEDULE.length - 1].id;
};

const SSTeachingSchedule = () => {
  const currentWeekId = getCurrentWeekId();

  return (
    <>
      <div className='activity-schedule'>
        <h3 className='info-section-header'>Adult Sunday School — 2026 Old Testament</h3>
        <table className='data-table'>
          <thead>
            <tr>
              <th>Date</th>
              <th>Class #1</th>
              <th>Class #2</th>
              <th>Link</th>
            </tr>
          </thead>
          <tbody>
            {ADULTTEACHINGSCHEDULE.map((week: AdultSundaySchoolTeachingType) => (
              <tr
                key={week.id}
                className={week.id === currentWeekId ? 'schedule-row-current' : ''}
              >
                <td data-label='Date' className='data-table-title'>{week.date}</td>
                <td data-label='Class #1'>{week.teacher1} — {week.teacher1Classroom}</td>
                <td data-label='Class #2'>{week.teacher2} — {week.teacher2Classroom}</td>
                <td data-label='Lesson'>
                  {week.lessonLink && (
                    <a
                      href={week.lessonLink}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='schedule-link'
                      aria-label={`Lesson for ${week.date}`}
                    >
                      <ExternalLinkIcon />
                    </a>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className='activity-schedule'>
        <h3 className='info-section-header'>Youth Sunday School — 2026 Old Testament</h3>
        <table className='data-table'>
          <thead>
            <tr>
              <th>Class</th>
              <th>Teachers</th>
              <th>Classroom</th>
            </tr>
          </thead>
          <tbody>
            {YOUTHTEACHING.map((course: YouthSundaySchoolTeachingType) => (
              <tr key={course.id}>
                <td data-label='Class' className='data-table-title'>{course.class}</td>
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

export default SSTeachingSchedule;
