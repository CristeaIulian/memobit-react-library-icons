import { palette } from './palette';

const cloud = 'M1.8 4.4a1.8 1.8 0 0 1-.2-3.6 2.6 2.6 0 0 1 4.9-.2A1.9 1.9 0 0 1 6.6 4.4z';

export const rainbow = (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em">
        <g fill="none" strokeWidth="1.8">
            <path d="M3.5 15.5a8.5 8.5 0 0 1 17 0" stroke={palette.red} />
            <path d="M5.2 15.5a6.8 6.8 0 0 1 13.6 0" stroke={palette.amberBright} />
            <path d="M6.9 15.5a5.1 5.1 0 0 1 10.2 0" stroke={palette.green} />
            <path d="M8.6 15.5a3.4 3.4 0 0 1 6.8 0" stroke={palette.blue} />
        </g>
        <path d={cloud} transform="translate(.6 14.1)" fill={palette.white} stroke={palette.edge} strokeWidth=".8" />
        <path d={cloud} transform="translate(14.8 14.1)" fill={palette.white} stroke={palette.edge} strokeWidth=".8" />
    </svg>
);
