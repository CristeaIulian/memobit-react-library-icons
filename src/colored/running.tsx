import { palette } from './palette';

export const running = (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em">
        <path d="M2.4 9.4h3.4M1.6 13h3M2.6 16.6h2.6" fill="none" stroke={palette.sky} strokeWidth="1.3" strokeLinecap="round" />
        <g fill="none" stroke={palette.rose} strokeLinecap="round" strokeLinejoin="round">
            <path d="M13.8 8.6l3 2.2 2.8-.2M13.8 8.6l-3.2.6-1.8 2.6" strokeWidth="1.8" />
            <path d="M11.8 14l-3 2.6-2.8-.8M11.8 14l2.8 2.8-.8 4.2" strokeWidth="2.3" />
            <path d="M14 8l-2.2 6" strokeWidth="3.2" />
        </g>
        <circle cx="15.6" cy="4.4" r="2.2" fill={palette.rose} />
        <circle cx="5.8" cy="15.8" r="1" fill={palette.ink} />
        <circle cx="13.8" cy="21" r="1" fill={palette.ink} />
    </svg>
);
