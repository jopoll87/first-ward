import { ExternalLinkIcon } from '../Icons';
import { TALKS, ConferenceTalkType } from '../../data/ConferenceTalkData';

const getCurrentDate = (talks: ConferenceTalkType[]): string => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const uniqueDates = [...new Set(talks.map(t => t.date))];
  for (const date of uniqueDates) {
    if (new Date(`${date}, 2026`) >= today) return date;
  }
  return uniqueDates[uniqueDates.length - 1];
};

const GeneralConference = () => {
  const currentDate = getCurrentDate(TALKS);

  return (
    <div>
      <table className='data-table'>
        <thead>
          <tr>
            <th>Date</th>
            <th>Conference Talk</th>
            <th>Link</th>
          </tr>
        </thead>
        <tbody>
          {TALKS.map((talk: ConferenceTalkType) => (
            <tr
              key={talk.id}
              className={talk.date === currentDate ? 'schedule-row-current' : ''}
            >
              <td data-label='Date' className='data-table-title'>{talk.date}</td>
              <td data-label='Talk'>
                {talk.name}: {talk.title}
              </td>
              <td data-label='Link'>
                {talk.url && (
                  <a href={talk.url} target='_blank' rel='noopener noreferrer' className='schedule-link' aria-label={`${talk.name}: ${talk.title}`}>
                    <ExternalLinkIcon />
                  </a>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default GeneralConference;
