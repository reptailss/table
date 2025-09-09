import React from 'react';

export const HistoryIconSvg = ({
								   color = 'currentColor',
							   }: {
	color?: string,
}) => {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			width={25}
			height={25}
			fill="none"
			viewBox="0 0 48 48"
		>
			<path fill={color} fillOpacity={0.01} d="M0 0h48v48H0z"/>
			<path
				stroke={color}
				strokeLinecap="round"
				strokeLinejoin="round"
				strokeWidth={4}
				d="M5.818 6.727V14h7.273"
			/>
			<path
				stroke={color}
				strokeLinecap="round"
				strokeLinejoin="round"
				strokeWidth={4}
				d="M4 24c0 11.046 8.954 20 20 20v0c11.046 0 20-8.954 20-20S35.046 4 24 4c-7.402 0-13.865 4.021-17.323 9.998"
			/>
			<path
				stroke={color}
				strokeLinecap="round"
				strokeLinejoin="round"
				strokeWidth={4}
				d="m24.005 12-.001 12.009 8.48 8.48"
			/>
		</svg>
	);
};

