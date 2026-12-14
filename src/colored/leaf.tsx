import { palette } from './palette';

export const leaf = (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em">
        <path d="M20.5 3C11.4 3 4.6 7.6 4.6 14.8c0 1.6.4 3 1 4.2 1.5.8 3.1 1.3 4.6 1.3 6.8 0 10.8-6.2 10.3-17.3z" fill={palette.green} />
        <path d="M20.5 3C15 8.6 10.2 13.6 5.6 19c1.5.8 3.1 1.3 4.6 1.3 6.8 0 10.8-6.2 10.3-17.3z" fill={palette.lime} />
        <path
            d="M3 21.6C7.6 15 12.8 9.4 20.5 3M10.6 13.4l-.6-3.8M13.8 10.4l3.4.6M8 16.4l3.8.8"
            fill="none"
            stroke={palette.greenDark}
            strokeWidth="1.2"
            strokeLinecap="round"
        />
    </svg>
);
