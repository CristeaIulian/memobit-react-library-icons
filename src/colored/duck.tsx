import { palette } from './palette';

export const duck = (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em">
        <path d="M17.6 10.6l3.8-2.6-.4 5z" fill={palette.yellow} />
        <ellipse cx="12.6" cy="13.4" rx="7.6" ry="4.6" fill={palette.yellow} />
        <circle cx="8" cy="7.6" r="3.8" fill={palette.yellow} />
        <path d="M4.6 7.2c-1.4-.3-2.8.1-3.4.9.6.9 2 1.4 3.6 1.2z" fill={palette.orange} />
        <path d="M10.8 12.6c1.8-1.8 5-2 6.8-.2-1.2 2.2-4.6 2.8-6.8.2z" fill={palette.yellowDeep} />
        <circle cx="7.2" cy="6.8" r=".8" fill={palette.ink} />
        <path d="M1 16.6c1.6 0 1.6 1 3.3 1s1.6-1 3.3-1 1.6 1 3.3 1 1.6-1 3.3-1 1.6 1 3.3 1 1.6-1 3.3-1 1.6 1 3.2 1V21H1z" fill={palette.sky} />
    </svg>
);
