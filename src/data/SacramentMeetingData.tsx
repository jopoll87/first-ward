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
    date: 'Sunday, October 25, 2026',
    conducting: 'Jason Poll',
    presiding: 'Bishop Miller',
    openingHymnNumber: 301,
    openingHymn: 'I Am a Child of God',
    invocation: 'Olivia Poll',
    sacramentHymnNumber: 1009,
    sacramentHymn: 'Gethsemane',
    speaker1: 'Primary Program',
    speaker2: '',
    intermediateHymnNumber: 0,
    intermediateHymn: '',
    speaker3: '',
    closingHymnNumber: 0,
    closingHymn: '',
    benediction: 'Will Keetch',
    isFast: false,
    isStreaming: false,
  },
];
