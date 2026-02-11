# study-remotion

Exploring **Remotion** — a framework for creating videos with React.

## What is Remotion?

[Remotion](https://www.remotion.dev/) lets you use React to create videos programmatically. It's like writing a React component that renders to MP4 instead of HTML.

```jsx
<MyVideoComponent fps={30} durationInFrames={150} width={1920} height={1080} />
```

## Quick Start

### Install Dependencies

```bash
npm install
```

### Preview

```bash
npm start
```

Opens a preview server at `http://localhost:3000` where you can see your video in real-time.

### Render to MP4

```bash
npm run build
```

Creates `out/video.mp4` with your rendered video.

## Key Concepts

### Composition
A composition is the top-level component that defines a video:
- **fps**: Frames per second (typically 30 or 60)
- **durationInFrames**: Total number of frames
- **width/height**: Output resolution

### useCurrentFrame()
Returns the current frame number (0 to durationInFrames).

```tsx
const frame = useCurrentFrame();
// Use this to create animations
```

### useVideoConfig()
Returns config about the current composition:
- `fps`: Frames per second
- `durationInFrames`: Total duration
- `width`, `height`: Dimensions

### Animations

**Spring animation:**
```tsx
const scale = spring({
  frame,
  fps,
  config: { stiffness: 100, damping: 10 },
  durationInFrames: 150,
});
```

**Linear interpolation:**
```tsx
const progress = frame / durationInFrames;
const opacity = interpolate(frame, [0, 50, 150], [0, 1, 0]);
```

## Project Structure

```
study-remotion/
├── src/
│   ├── index.tsx           # Root composition definitions
│   ├── MyComposition.tsx    # Example video component
│   └── ...                 # Add more compositions here
├── package.json
├── tsconfig.json
└── README.md
```

## Examples to Try

### 1. Text Animation
```tsx
<div style={{ opacity, transform: `scale(${scale})` }}>
  Hello, Remotion!
</div>
```

### 2. Sequence (Timeline)
```tsx
<Sequence from={0} durationInFrames={50}>
  <Intro />
</Sequence>
<Sequence from={50} durationInFrames={100}>
  <Main />
</Sequence>
```

### 3. Image/Video Import
```tsx
import { Img } from 'remotion';

<Img src="image.png" style={{ width: '100%' }} />
```

### 4. Audio
```tsx
import { Audio } from 'remotion';

<Audio src="song.mp3" />
```

## Performance Tips

- Use `memoization` for expensive components
- Render at lower quality first (preview), then final render
- Use `--concurrency` flag for faster rendering (uses multiple cores)
- Cache generated assets (images, fonts) before rendering

## Rendering Options

### Preview Mode
```bash
npm start
```
Fast iteration, see changes in real-time.

### Render to MP4
```bash
npm run build
```
Produces final H.264 MP4 video.

### Benchmark
```bash
npm run benchmark
```
Measures performance (frames/second rendering speed).

## Resources

- [Remotion Docs](https://www.remotion.dev/docs)
- [API Reference](https://www.remotion.dev/docs/composition)
- [Examples](https://github.com/remotion-dev/examples)
- [Remotion Discord](https://discord.gg/6VzzNDwUqd)

## Use Cases

- 📊 Animated data visualizations
- 📹 Social media videos (shorts, reels)
- 📺 Intro/outro sequences
- 🎓 Tutorial animations
- 💼 Business presentations
- 🎨 Generative art
- 🎬 Dynamic video composition (programmatic editing)

## Next Steps

1. **Modify `MyComposition.tsx`** with your own visuals
2. **Add more compositions** in `src/`
3. **Use animations** (spring, interpolate, etc.)
4. **Import media** (images, audio, fonts)
5. **Render to MP4** when happy with preview

## License

MIT
