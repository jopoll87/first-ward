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
    date: 'Sunday, December 6, 2026',
    conducting: 'Jason Poll',
    presiding: 'Jason Poll',
    openingHymnNumber: 212,
    openingHymn: 'Far, Far Away on Judea\'s Plains',
    invocation: 'Ellie Jeppsen',
    sacramentHymnNumber: 187,
    sacramentHymn: 'God Loved Us, So He Sent His Son',
    speaker1: '',
    speaker2: '',
    intermediateHymnNumber: 0,
    intermediateHymn: '',
    speaker3: '',
    closingHymnNumber: 203,
    closingHymn: 'Angles We Have Heard on High',
    benediction: 'Shane Cooper',
    isFast: true,
    isStreaming: false,
  },
];
