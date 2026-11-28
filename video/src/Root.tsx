import React from 'react';
import {Composition} from 'remotion';
import {KineticWord} from './KineticWord';
import {FPS} from './theme';

// Una composición por formato (efecto 08). Por ahora muestran la prueba de tipografía.
export const RemotionRoot: React.FC = () => (
	<>
		<Composition id="Trailer" component={KineticWord} durationInFrames={45 * FPS} fps={FPS} width={1920} height={1080} defaultProps={{text: 'Write.'}} />
		<Composition id="Vertical" component={KineticWord} durationInFrames={20 * FPS} fps={FPS} width={1080} height={1920} defaultProps={{text: 'Write.'}} />
		<Composition id="Square" component={KineticWord} durationInFrames={15 * FPS} fps={FPS} width={1080} height={1080} defaultProps={{text: 'Write.'}} />
	</>
);
