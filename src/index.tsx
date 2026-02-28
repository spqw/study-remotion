import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {MyComposition} from './MyComposition';
import {RepoShowcase} from './RepoShowcase';
import {BenchmarkViz} from './BenchmarkViz';
import {SessionSummary} from './SessionSummary';
import {StrategyViz} from './StrategyViz';

export const RemotionRoot: React.FC = () => {
	return (
		<>
			<Composition
				id="MyComposition"
				component={MyComposition}
				durationInFrames={150}
				fps={30}
				width={1920}
				height={1080}
			/>
			<Composition
				id="RepoShowcase"
				component={RepoShowcase}
				durationInFrames={300}
				fps={30}
				width={1920}
				height={1080}
			/>
			<Composition
				id="BenchmarkViz"
				component={BenchmarkViz}
				durationInFrames={240}
				fps={30}
				width={1920}
				height={1080}
			/>
			<Composition
				id="SessionSummary"
				component={SessionSummary}
				durationInFrames={360}
				fps={30}
				width={1920}
				height={1080}
			/>
			<Composition
				id="StrategyViz"
				component={StrategyViz}
				durationInFrames={270}
				fps={30}
				width={1920}
				height={1080}
			/>
		</>
	);
};

registerRoot(RemotionRoot);
