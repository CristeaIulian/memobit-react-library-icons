import { palette } from './palette';

export const night = (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em">
        <circle cx="12" cy="12" r="10" fill={palette.indigoDark} />
        <circle cx="10.4" cy="12.6" r="5.8" fill={palette.yellow} />
        <circle cx="13.2" cy="10.2" r="4.8" fill={palette.indigoDark} />
        <path d="M17 13.6l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6zM14.6 5.6l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4z" fill={palette.white} />
        <circle cx="7" cy="6.4" r=".6" fill={palette.white} />
    </svg>
);
