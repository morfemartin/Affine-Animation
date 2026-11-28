import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {EASE} from './theme';

// Efecto 02: palabra de una línea que entra por máscara y gana peso.
export const KineticWord: React.FC<{text: string}> = ({text}) => {
	const frame = useCurrentFrame();
	const y = interpolate(frame, [0, 8], [100, 0], {easing: EASE, extrapolateRight: 'clamp'});
	const weight = interpolate(frame, [8, 30], [400, 700], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	return (
		<AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', background: '#fff'}}>
			<div style={{overflow: 'hidden'}}>
				<div
					style={{
						transform: `translateY(${y}%)`,
						fontFamily: 'Inter, sans-serif',
						fontSize: 160,
						fontVariationSettings: `'wght' ${weight}`,
						fontWeight: weight,
						color: '#111',
					}}
				>
					{text}
				</div>
			</div>
		</AbsoluteFill>
	);
};
