import React from 'react';

export const UpIconSvg = ({
							  color = 'currentColor',
						  }: {
	color?: string,
}) => {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			width={20}
			height={20}
			fill="none"
			stroke={color}
			strokeLinecap="square"
			aria-labelledby="chevronUpIconTitle"
			color={color}
			viewBox="0 0 24 24"
		>
			<title>{"Chevron Up"}</title>
			<path d="m6 14 6-6 6 6h0"/>
		</svg>
	);
};

