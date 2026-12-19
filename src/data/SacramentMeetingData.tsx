export type MeetingData = {
  id: number;
  date: string;
  presiding: string;
  conducting: string;
  openingHymnNumber: number;
  openingHymn: string;
  sacramentHymnNumber: number;
  sacramentHymn: string;
  intermediateHymnNumber: number;
  intermediateHymn: string;
  closingHymnNumber: number;
  closingHymn: string;
  invocation: string;
  benediction: string;
  speaker1?: string;
  speaker2?: string;
  speaker3?: string;
  speaker4?: string;
  speaker5?: string;
  isFast: boolean;
  isStreaming: boolean;
};

export const PROGRAMS = [
  {
    id: 1,
    date: 'Sunday, December 20, 2026',
    conducting: 'Bishop Miller',
    presiding: 'Bishop Miller',
    openingHymnNumber: 204,
    openingHymn: 'Silent Night',
    invocation: 'Steve Decker',
    sacramentHymnNumber: 196,
    sacramentHymn: 'Jesus, Once of Humble Birth',
    speaker1: 'Jenne Talbot',
    speaker2: 'Jeff Brown',
    intermediateHymnNumber: 0,
    intermediateHymn: '',
    speaker3: '',
    closingHymnNumber: 202,
    closingHymn: 'Oh, Come, All Ye Faithful',
    benediction: 'Kelly Olson',
    isFast: false,
    isStreaming: true,
  },
];
