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
    date: 'Sunday, October 18, 2026',
    conducting: 'Jason Poll',
    presiding: 'Bishop Miller',
    openingHymnNumber: 142,
    openingHymn: 'Sweet Hour of Prayer',
    invocation: 'Sarah Dickson',
    sacramentHymnNumber: 1008,
    sacramentHymn: 'Bread of Life, Living Water',
    speaker1: 'Emmee Poll',
    speaker2: 'Sydney Leavitt',
    intermediateHymnNumber: 0,
    intermediateHymn: '',
    speaker3: 'Kalan Leavitt',
    closingHymnNumber: 3,
    closingHymn: 'Now Let Us Rejoice',
    benediction: 'Colby Bentley',
    isFast: true,
    isStreaming: false,
  },
];
