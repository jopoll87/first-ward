export type AdultSundaySchoolTeachingType = {
  id: number;
  date: string;
  teacher1: string;
  teacher2: string;
  teacher1Classroom: string;
  teacher2Classroom: string;
  lessonLink: string;
}

export type YouthSundaySchoolTeachingType = {
  id: number;
  class: string;
  teachers: string;
  classroom: string;
}

export type PresidencyType = {
  id: number;
  calling: string;
  name: string;
};

export const SUNDAYSCHOOLPRESIDENCY = [
  {
    id: 1,
    calling: 'President',
    name: 'Jenne Talbot',
  },
  {
    id: 2,
    calling: '1st Counselor',
    name: 'Kristina Richardson',
  },
  {
    id: 3,
    calling: '2nd Counselor',
    name: 'Carina Love',
  },
  {
    id: 4,
    calling: 'Secretary',
    name: 'Kenzie Esplin',
  }
]

export const ADULTTEACHINGSCHEDULE = [
  {
    id: 1,
    date: 'October 25',
    teacher1: 'Krista Funk',
    teacher1Classroom: 'Young Women',
    teacher2: 'Terry Bybee',
    teacher2Classroom: 'Relief Society',
    lessonLink: 'https://www.churchofjesuschrist.org/study/manual/come-follow-me-for-home-and-church-old-testament-2026/43?lang=eng'
  },
  {
    id: 2,
    date: 'November 1',
    teacher1: 'Kaylee McKay',
    teacher1Classroom: 'Young Women',
    teacher2: 'Mike Poll',
    teacher2Classroom: 'Relief Society',
    lessonLink: 'https://www.churchofjesuschrist.org/study/manual/come-follow-me-for-home-and-church-old-testament-2026/44?lang=eng'
  },
  {
    id: 3,
    date: 'November 8',
    teacher1: 'Krista Funk',
    teacher1Classroom: 'Young Women',
    teacher2: 'Terry Bybee',
    teacher2Classroom: 'Relief Society',
    lessonLink: 'https://www.churchofjesuschrist.org/study/manual/come-follow-me-for-home-and-church-old-testament-2026/45?lang=eng'
  },
  {
    id: 4,
    date: 'November 15',
    teacher1: 'Kaylee McKay',
    teacher1Classroom: 'Young Women',
    teacher2: 'Mike Poll',
    teacher2Classroom: 'Relief Society',
    lessonLink: 'https://www.churchofjesuschrist.org/study/manual/come-follow-me-for-home-and-church-old-testament-2026/46?lang=eng'
  },
  {
    id: 5,
    date: 'November 22',
    teacher1: 'Krista Funk',
    teacher1Classroom: 'Young Women',
    teacher2: 'Terry Bybee',
    teacher2Classroom: 'Relief Society',
    lessonLink: 'https://www.churchofjesuschrist.org/study/manual/come-follow-me-for-home-and-church-old-testament-2026/47?lang=eng'
  },
  {
    id: 6,
    date: 'November 29',
    teacher1: 'No Lesson',
    teacher1Classroom: '5th Sunday',
    teacher2: 'No Lesson',
    teacher2Classroom: '5th Sunday',
    lessonLink: ''
  },
  {
    id: 7,
    date: 'December 6',
    teacher1: 'Kaylee McKay',
    teacher1Classroom: 'Young Women',
    teacher2: 'Mike Poll',
    teacher2Classroom: 'Relief Society',
    lessonLink: 'https://www.churchofjesuschrist.org/study/manual/come-follow-me-for-home-and-church-old-testament-2026/49?lang=eng'
  },
  {
    id: 8,
    date: 'December 13',
    teacher1: 'No Lesson',
    teacher1Classroom: 'Stake Conference',
    teacher2: 'No Lesson',
    teacher2Classroom: 'Stake Conference',
    lessonLink: ''
  },
  {
    id: 9,
    date: 'December 20',
    teacher1: 'No Lesson',
    teacher1Classroom: 'Christmas',
    teacher2: 'No Lesson',
    teacher2Classroom: 'Christmas',
    lessonLink: ''
  },
  {
    id: 10,
    date: 'December 27',
    teacher1: 'Krista Funk',
    teacher1Classroom: 'Young Women',
    teacher2: 'Terry Bybee',
    teacher2Classroom: 'Relief Society',
    lessonLink: 'https://www.churchofjesuschrist.org/study/manual/come-follow-me-for-home-and-church-old-testament-2026/52?lang=eng'
  },
  // {
  //   id: 11,
  //   date: 'November 15',
  //   teacher1: '',
  //   teacher1Classroom: 'Relief Society',
  //   teacher2: 'Jenne Talbot',
  //   teacher2Classroom: 'Young Women',
  //   lessonLink: 'https://www.churchofjesuschrist.org/study/manual/come-follow-me-for-home-and-church-old-testament-2026/46?lang=eng'
  // },
  // {
  //   id: 12,
  //   date: 'November 22',
  //   teacher1: '',
  //   teacher1Classroom: 'Relief Society',
  //   teacher2: 'Jenne Talbot',
  //   teacher2Classroom: 'Young Women',
  //   lessonLink: 'https://www.churchofjesuschrist.org/study/manual/come-follow-me-for-home-and-church-old-testament-2026/47?lang=eng'
  // },
  // {
  //   id: 13,
  //   date: 'November 29',
  //   teacher1: '',
  //   teacher1Classroom: 'Relief Society',
  //   teacher2: 'Jenne Talbot',
  //   teacher2Classroom: 'Young Women',
  //   lessonLink: 'https://www.churchofjesuschrist.org/study/manual/come-follow-me-for-home-and-church-old-testament-2026/48?lang=eng'
  // },
]

export const YOUTHTEACHING = [
  {
    id: 1,
    class: 'Course 12',
    teachers: 'Cami & Matt Miller',
    classroom: 'Room #7',
  },
  {
    id: 2,
    class: 'Course 13',
    teachers: 'Ashley & Taylor Bench',
    classroom: 'Room #1',
  },
  {
    id: 3,
    class: 'Course 14 & 15',
    teachers: 'Ellie & Mckay Spencer',
    classroom: 'Room #13',
  },
  {
    id: 4,
    class: 'Course 16 & 17',
    teachers: 'Brooke DeLong & Holly MacDougall',
    classroom: 'Stage',
  },
]