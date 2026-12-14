import { palette } from './palette';

export const train = (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em">
        <path d="M8 18.6l-1.8 3.4M16 18.6l1.8 3.4M6.9 20.7h10.2" fill="none" stroke={palette.steel} strokeWidth="1.2" strokeLinecap="round" />
        <rect x="5" y="2.6" width="14" height="15.4" rx="3.6" fill={palette.red} />
        <path d="M8.6 2.6h6.8A3.6 3.6 0 0 1 19 6.2H5a3.6 3.6 0 0 1 3.6-3.6z" fill={palette.redDark} />
        <rect x="7.2" y="7.4" width="9.6" height="4.8" rx="1" fill={palette.skyLight} />
        <path d="M12 7.4v4.8" stroke={palette.red} strokeWidth="1" />
        <circle cx="8.6" cy="14.9" r="1.3" fill={palette.yellow} />
        <circle cx="15.4" cy="14.9" r="1.3" fill={palette.yellow} />
        <rect x="10.4" y="14.2" width="3.2" height="1.4" rx=".7" fill={palette.redDark} />
        <rect x="6.4" y="17.4" width="11.2" height="1.6" rx=".8" fill={palette.ink} />
    </svg>
);
