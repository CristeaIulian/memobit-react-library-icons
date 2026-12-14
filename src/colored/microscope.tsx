import { palette } from './palette';

export const microscope = (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em">
        <path d="M9.6 9.2c-2.6 1.6-3.6 4.8-2.4 7.6.5 1.2 1.4 2 2.4 2.6" fill="none" stroke={palette.violet} strokeWidth="2.6" strokeLinecap="round" />
        <rect x="7.6" y="14.2" width="10.4" height="1.5" rx=".6" fill={palette.slate} />
        <rect x="11.6" y="13.3" width="4.8" height="1" rx=".3" fill={palette.skyLight} stroke={palette.edge} strokeWidth=".6" />
        <circle cx="14" cy="17.6" r="1.3" fill={palette.amberBright} />
        <rect x="5" y="19.2" width="14" height="2.6" rx="1.1" fill={palette.slate} />
        <g transform="rotate(-35 11 8)">
            <rect x="10" y="10.4" width="2" height="2.2" fill={palette.slate} />
            <rect x="9.4" y="2.4" width="3.2" height="8.6" rx=".8" fill={palette.indigo} />
            <rect x="9" y="1.2" width="4" height="2" rx=".6" fill={palette.ink} />
        </g>
        <circle cx="8.4" cy="11.2" r="1.3" fill={palette.violetLight} stroke={palette.violet} strokeWidth=".8" />
    </svg>
);
