import { palette } from './palette';

export const workout = (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em">
        <g transform="rotate(-45 12 12)">
            <rect x="1.4" y="10.9" width="21.2" height="2.2" rx=".6" fill={palette.steel} />
            <rect x="2.6" y="8.2" width="2.4" height="7.6" rx=".9" fill={palette.orangeDark} />
            <rect x="19" y="8.2" width="2.4" height="7.6" rx=".9" fill={palette.orangeDark} />
            <rect x="5" y="6.4" width="2.6" height="11.2" rx="1" fill={palette.orange} />
            <rect x="16.4" y="6.4" width="2.6" height="11.2" rx="1" fill={palette.orange} />
        </g>
    </svg>
);
