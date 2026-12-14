import { palette } from './palette';

export const fish = (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em">
        <path d="M8.4 8c1.6-2.4 4.8-3 7-1.6l-1.2 2z" fill={palette.orangeDark} />
        <path d="M17 12.6l4.8-4.4c.7 3 .7 5.8 0 8.8z" fill={palette.orangeDark} />
        <ellipse cx="10.6" cy="12.6" rx="8" ry="5.2" fill={palette.orange} />
        <path d="M7.3 8.2Q5.9 12.6 7.3 17M12.7 7.9q-1.2 4.7 0 9.4" fill="none" stroke={palette.white} strokeWidth="1.6" />
        <circle cx="5" cy="11.6" r="1" fill={palette.ink} />
        <circle cx="3.6" cy="5.4" r="1" fill="none" stroke={palette.sky} strokeWidth=".8" />
        <circle cx="5.8" cy="3" r=".7" fill="none" stroke={palette.sky} strokeWidth=".8" />
    </svg>
);
