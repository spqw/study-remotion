import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';

const STRATEGIES = [
  { name: 'Chain-of-Thought', cat: 'Sequential', color: '#ff6b6b' },
  { name: 'Tree-of-Thoughts', cat: 'Search', color: '#51cf66' },
  { name: 'MCTS', cat: 'Search', color: '#51cf66' },
  { name: 'Graph-of-Thoughts', cat: 'Search', color: '#51cf66' },
  { name: 'ReAct', cat: 'Agentic', color: '#ffd43b' },
  { name: 'Reflexion', cat: 'Agentic', color: '#ffd43b' },
  { name: 'Voyager', cat: 'Agentic', color: '#ffd43b' },
  { name: 'Self-Refine', cat: 'Iterative', color: '#4dabf7' },
  { name: 'Self-Consistency', cat: 'Ensemble', color: '#cc5de8' },
  { name: 'CoT-SC', cat: 'Ensemble', color: '#cc5de8' },
  { name: 'Debate', cat: 'Ensemble', color: '#cc5de8' },
  { name: 'Decomposed', cat: 'Decomposition', color: '#ff922b' },
  { name: 'Least-to-Most', cat: 'Decomposition', color: '#ff922b' },
  { name: 'Skeleton-of-Thought', cat: 'Decomposition', color: '#ff922b' },
  { name: 'Plan-and-Solve', cat: 'Decomposition', color: '#ff922b' },
  { name: 'RAG', cat: 'Retrieval', color: '#20c997' },
  { name: 'Meta-Prompting', cat: 'Meta', color: '#868e96' },
  { name: 'Zero-Shot CoT', cat: 'Sequential', color: '#ff6b6b' },
];

const CATEGORIES = ['Sequential', 'Search', 'Agentic', 'Iterative', 'Ensemble', 'Decomposition', 'Retrieval', 'Meta'];

const StrategyPill: React.FC<{ s: typeof STRATEGIES[0]; i: number }> = ({ s, i }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const delay = 40 + i * 8;
  const scale = spring({ frame: frame - delay, fps, config: { damping: 12, stiffness: 100 }, durationInFrames: 20 });
  const opacity = interpolate(frame - delay, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 8,
      background: `${s.color}18`, border: `1px solid ${s.color}40`,
      borderRadius: 8, padding: '6px 14px', margin: 4,
      transform: `scale(${Math.min(scale, 1)})`, opacity: Math.min(opacity, 1),
    }}>
      <div style={{ width: 8, height: 8, borderRadius: '50%', background: s.color }} />
      <span style={{ fontSize: 16, fontWeight: 600, color: '#fff' }}>{s.name}</span>
    </div>
  );
};

export const StrategyViz: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleScale = spring({ frame, fps, config: { damping: 12, stiffness: 60 }, durationInFrames: 30 });
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const catFade = interpolate(frame, [20, 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const countFade = interpolate(frame, [200, 230], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{
      background: 'linear-gradient(135deg, #0a0a1a 0%, #1a0a2e 50%, #0a1628 100%)',
      fontFamily: 'SF Pro Display, Helvetica Neue, Arial, sans-serif',
      padding: '60px 100px', color: '#fff', opacity: fadeIn,
    }}>
      <div style={{ transform: `scale(${Math.min(titleScale, 1)})`, marginBottom: 20 }}>
        <h1 style={{ fontSize: 44, fontWeight: 800, margin: 0, letterSpacing: -1 }}>
          37 AI Planning Strategies
        </h1>
        <p style={{ fontSize: 22, color: '#00d4ff', margin: '8px 0 0', fontWeight: 300 }}>
          study-beads — Pluggable strategy framework for multi-agent orchestration
        </p>
      </div>

      {/* Category legend */}
      <div style={{ display: 'flex', gap: 16, marginBottom: 20, opacity: catFade, flexWrap: 'wrap' }}>
        {CATEGORIES.map(cat => {
          const color = STRATEGIES.find(s => s.cat === cat)?.color || '#fff';
          return (
            <div key={cat} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: color }} />
              <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)' }}>{cat}</span>
            </div>
          );
        })}
      </div>

      {/* Strategy pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 2, maxWidth: 1700 }}>
        {STRATEGIES.map((s, i) => <StrategyPill key={s.name} s={s} i={i} />)}
      </div>

      {/* Summary stat */}
      <div style={{
        position: 'absolute', bottom: 60, left: 100, right: 100, opacity: countFade,
        background: 'rgba(0, 212, 255, 0.08)', borderRadius: 16, padding: '20px 32px',
        borderLeft: '4px solid #00d4ff', display: 'flex', alignItems: 'center', gap: 24,
      }}>
        <div style={{ fontSize: 48, fontWeight: 800, color: '#00d4ff' }}>37</div>
        <div>
          <div style={{ fontSize: 22, fontWeight: 700 }}>
            Strategies auto-selected per task via scoring
          </div>
          <div style={{ fontSize: 16, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>
            Planner (Opus 4) → Implementer (Sonnet) → Analyzer (Haiku) pipeline
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
