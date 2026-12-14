import { palette } from './palette';

export const dinosaur = (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em">
        <rect x="10.2" y="15" width="2.2" height="5.4" rx=".9" fill={palette.greenDark} />
        <rect x="16" y="15" width="2.2" height="5.4" rx=".9" fill={palette.greenDark} />
        <path d="M17.4 12c2.6.2 4.4 1.8 5.2 4.2-1.8-1-3.8-1.2-5.8-.8z" fill={palette.green} />
        <path d="M7.6 13C6.2 10.4 5.4 7.8 5.4 5h3.2c0 2.4.6 4.2 2.2 6.4z" fill={palette.green} />
        <ellipse cx="6.4" cy="4.8" rx="2.8" ry="1.9" fill={palette.green} />
        <ellipse cx="13" cy="13.6" rx="6.4" ry="4.2" fill={palette.green} />
        <rect x="8.2" y="15.6" width="2.2" height="5" rx=".9" fill={palette.green} />
        <rect x="14" y="15.6" width="2.2" height="5" rx=".9" fill={palette.green} />
        <path d="M7.8 15.4c2 1.6 8.4 1.6 10.6 0-.8 1.4-3 2.3-5.3 2.3s-4.5-.9-5.3-2.3z" fill={palette.greenLight} />
        <circle cx="11" cy="11.2" r="1" fill={palette.greenDark} />
        <circle cx="14.2" cy="10.4" r="1" fill={palette.greenDark} />
        <circle cx="17" cy="11.6" r=".8" fill={palette.greenDark} />
        <circle cx="5.4" cy="4.3" r=".6" fill={palette.ink} />
    </svg>
);
