import type { ReactNode } from 'react';

type InfoRowProps = { label: ReactNode; value: ReactNode; className?: string };

const InfoRow = ({ label, value, className = '' }: InfoRowProps) => (
  <div className={`info-row ${className}`.trim()}>
    <span className='info-row-label'>{label}</span>
    <span className='info-row-value'>{value}</span>
  </div>
);

export default InfoRow;
