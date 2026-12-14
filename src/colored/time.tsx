import { palette } from './palette';

export const time = (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em">
        <circle cx="12" cy="12" r="10" fill={palette.blue} />
        <circle cx="12" cy="12" r="7.6" fill={palette.white} />
        <path d="M12 5.6v1.5M18.4 12h-1.5M12 18.4v-1.5M5.6 12h1.5" fill="none" stroke={palette.steel} strokeWidth="1.3" strokeLinecap="round" />
        <path d="M12 12V7.4M12 12l3 1.8" fill="none" stroke={palette.ink} strokeWidth="1.7" strokeLinecap="round" />
        <circle cx="12" cy="12" r="1.1" fill={palette.red} />
    </svg>
);
