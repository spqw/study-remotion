import React from 'react';
import {AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const MyComposition: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	// Spring animation example
	const scale = spring({
		frame,
		fps,
		config: {
			damping: 200,
			mass: 1,
			overshootClamping: false,
			restDisplacementThreshold: 0.001,
			restSpeedThreshold: 0.001,
			stiffness: 100,
		},
		durationInFrames: 150,
	});

	const rotate = (frame / 150) * 360;

	return (
		<AbsoluteFill
			style={{
				backgroundColor: '#1f1f1f',
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				fontSize: 100,
				color: 'white',
				fontWeight: 'bold',
				fontFamily: 'Helvetica, Arial',
			}}
		>
			<div
				style={{
					transform: `scale(${scale}) rotate(${rotate}deg)`,
					textAlign: 'center',
				}}
			>
				<div style={{ marginBottom: 20 }}>🎬</div>
				<h1 style={{ margin: 0, marginBottom: 20 }}>Remotion</h1>
				<p
					style={{
						fontSize: 40,
						margin: 0,
						color: '#00d4ff',
					}}
				>
					Videos in React
				</p>
			</div>
		</AbsoluteFill>
	);
};
