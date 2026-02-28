import React from 'react';
import {
  AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig,
  interpolate, Easing
} from 'remotion';

const REPOS = [
  { name: 'yepanywhere', desc: 'AI Agent Supervisor Dashboard', color: '#00d4ff' },
  { name: 'deepwiki-open', desc: 'Auto-generate wikis for any repo', color: '#ff6b6b' },
  { name: 'study-duckdb-s3', desc: 'Parquet vs JSON benchmarks', color: '#51cf66' },
  { name: 'study-remotion', desc: 'Programmatic video generation', color: '#ffd43b' },
  { name: 'agent-slack', desc: 'AI-powered Slack automation', color: '#cc5de8' },
  { name: 'fider', desc: 'Feature request & voting platform', color: '#ff922b' },
];

const Particle: React.FC<{ delay: number; x: number; y: number }> = ({ delay, x, y }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame - delay, [0, 30, 250, 300], [0, 0.6, 0.6, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const yOffset = interpolate(frame - delay, [0, 300], [0, -200], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{
      position: 'absolute', left: `${x}%`, top: `${y + yOffset * 0.1}%`,
      width: 4, height: 4, borderRadius: '50%',
      background: `rgba(0, 212, 255, ${opacity})`,
    }} />
  );
};

const RepoCard: React.FC<{ repo: typeof REPOS[0]; index: number }> = ({ repo, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const delay = index * 15;
  const scale = spring({ frame: frame - delay, fps, config: { damping: 12, stiffness: 80 }, durationInFrames: 40 });
  const opacity = interpolate(frame - delay, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{
      transform: `scale(${Math.min(scale, 1)})`, opacity,
      background: 'rgba(255,255,255,0.05)', borderRadius: 16,
      padding: '20px 30px', marginBottom: 16,
      borderLeft: `4px solid ${repo.color}`, backdropFilter: 'blur(10px)',
      display: 'flex', alignItems: 'center', gap: 20,
    }}>
      <div style={{ width: 12, height: 12, borderRadius: '50%', background: repo.color, flexShrink: 0 }} />
      <div>
        <div style={{ fontSize: 32, fontWeight: 700, color: '#fff', fontFamily: 'SF Pro Display, Helvetica, sans-serif' }}>
          {repo.name}
        </div>
        <div style={{ fontSize: 20, color: 'rgba(255,255,255,0.6)', fontFamily: 'SF Pro Text, Helvetica, sans-serif' }}>
          {repo.desc}
        </div>
      </div>
    </div>
  );
};

export const RepoShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const titleScale = spring({ frame, fps, config: { damping: 15, stiffness: 60 }, durationInFrames: 60 });
  const statsOpacity = interpolate(frame, [60, 90], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [durationInFrames - 30, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  const particles = Array.from({ length: 30 }, (_, i) => ({
    x: (i * 37 + 13) % 100, y: (i * 53 + 7) % 100, delay: i * 5,
  }));

  return (
    <AbsoluteFill style={{
      background: 'linear-gradient(135deg, #0a0a1a 0%, #1a0a2e 50%, #0a1628 100%)',
      fontFamily: 'SF Pro Display, Helvetica Neue, Arial, sans-serif',
      opacity: fadeOut,
    }}>
      {particles.map((p, i) => <Particle key={i} {...p} />)}

      <Sequence from={0} durationInFrames={90}>
        <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
          <div style={{ transform: `scale(${titleScale})`, textAlign: 'center' }}>
            <div style={{ fontSize: 80, fontWeight: 800, color: '#fff', letterSpacing: -2 }}>
              200+ Repos
            </div>
            <div style={{ fontSize: 36, color: '#00d4ff', marginTop: 10, fontWeight: 300 }}>
              16 Cores | 61 GB RAM | Built with AI
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={90} durationInFrames={210}>
        <AbsoluteFill style={{ padding: '60px 120px', justifyContent: 'center' }}>
          <div style={{ opacity: statsOpacity }}>
            <div style={{ fontSize: 28, color: 'rgba(255,255,255,0.4)', marginBottom: 30, textTransform: 'uppercase', letterSpacing: 4 }}>
              Featured Projects
            </div>
            {REPOS.map((repo, i) => <RepoCard key={repo.name} repo={repo} index={i} />)}
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
