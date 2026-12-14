import { palette } from './palette';

export const saturn = (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em">
        <g transform="rotate(-20 12 12)" fill="none">
            <path d="M1.8 12a10.2 3.2 0 0 1 20.4 0" stroke={palette.orangeDark} strokeWidth="1.7" />
            <circle cx="12" cy="12" r="6.4" fill={palette.amberBright} />
            <path d="M6.3 9.8h11.4" stroke={palette.amber} strokeWidth="1.2" />
            <path d="M6.4 14.4h11.2" stroke={palette.ochre} strokeWidth="1" />
            <path d="M1.8 12a10.2 3.2 0 0 0 20.4 0" stroke={palette.orangeDark} strokeWidth="1.7" />
        </g>
    </svg>
);
