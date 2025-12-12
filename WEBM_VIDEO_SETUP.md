# WEBM Alpha Video Background Setup Guide

## 📋 Project Structure

```
your-project/
├── public/
│   └── videos/
│       ├── background.webm
│       ├── hero-background.webm
│       ├── custom-background.webm
│       └── effects/
│           ├── particles.webm
│           └── glow.webm
├── src/
│   ├── components/
│   │   ├── TransparentVideoBackground.tsx
│   │   ├── TransparentVideoBackground.css
│   │   ├── MultiLayerVideoBackground.tsx
│   │   └── VideoBackgroundExamples.tsx
│   └── pages/
│       └── Index.tsx
```

## 🚀 Quick Start

### 1. Create Video Directories
```bash
mkdir -p public/videos/effects
```

### 2. Add Your WEBM Videos
Place your WebM files (VP9 codec with alpha channel) in:
- `public/videos/background.webm`
- `public/videos/effects/particles.webm`
- `public/videos/effects/glow.webm`

### 3. Basic Usage in React Component

```tsx
import TransparentVideoBackground from "@/components/TransparentVideoBackground";

export default function Home() {
  return (
    <div className="min-h-screen">
      <TransparentVideoBackground 
        src="/videos/background.webm"
        zIndex={-1}
      />
      {/* Your content here */}
    </div>
  );
}
```

## 🎥 Component Props

### TransparentVideoBackground

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `src` | `string` | Required | Path to WEBM file (e.g., `/videos/background.webm`) |
| `className` | `string` | `"video-bg-fullscreen"` | CSS class for styling |
| `style` | `React.CSSProperties` | `undefined` | Inline styles |
| `zIndex` | `number` | `-1` | Z-index for layering |

### MultiLayerVideoBackground

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `layers` | `VideoLayer[]` | Required | Array of video layers |
| `containerClassName` | `string` | `"video-bg-container"` | Container CSS class |
| `zIndex` | `number` | `-1` | Z-index for layering |

#### VideoLayer Interface

```tsx
interface VideoLayer {
  src: string;                    // Path to WEBM file
  className?: string;             // Custom CSS class
  opacity?: number;               // Layer opacity (0-1)
  blendMode?: string;             // CSS blend mode
}
```

## 🎨 CSS Classes Available

### Fullscreen Videos
```css
.video-bg-fullscreen  /* Covers entire viewport */
.transparent-video-bg /* Base styling for all videos */
```

### Section-Specific Videos
```css
.video-bg-section     /* For videos in specific sections */
```

### Layered Videos
```css
.video-bg-container   /* Container for multiple layers */
.video-bg-layer       /* Individual layer styling */
.video-bg-layer--particles /* Pre-configured particles layer */
.video-bg-layer--glow      /* Pre-configured glow layer */
.video-bg-layer--effects   /* Pre-configured effects layer */
```

## 📱 Responsive Behavior

Videos automatically:
- Scale to fill the container (`object-fit: cover`)
- Center within the container (`object-position: center`)
- Maintain aspect ratio across all screen sizes
- Respect `prefers-reduced-motion` for accessibility

## 🔧 WebM File Requirements

### Codec & Format
- **Video Codec**: VP9
- **Audio**: None (muted anyway)
- **Transparency**: Alpha channel required
- **Container**: WebM

### Creating WEBM Files from Video

#### Using FFmpeg:
```bash
# Create WebM with alpha channel (VP9)
ffmpeg -i input.mov \
  -c:v libvpx-vp9 \
  -pix_fmt yuva420p \
  -b:v 0 \
  -crf 25 \
  output.webm

# For optimized file size:
ffmpeg -i input.mov \
  -c:v libvpx-vp9 \
  -pix_fmt yuva420p \
  -b:v 500k \
  output.webm
```

#### Using Adobe Media Encoder:
1. Import your video
2. Select WebM preset
3. Enable alpha channel in settings
4. Export

## 🌐 Browser Compatibility

| Browser | Support |
|---------|---------|
| Chrome/Edge | ✅ Full support |
| Firefox | ✅ Full support |
| Safari | ⚠️ Limited (use fallback) |
| Opera | ✅ Full support |

### Safari Fallback
For Safari, consider using MP4 with alpha or a still image:

```tsx
<video autoPlay loop muted playsInline>
  <source src="/videos/background.webm" type="video/webm" />
  <source src="/videos/background.mp4" type="video/mp4" />
  <img src="/videos/background-fallback.jpg" />
</video>
```

## 💡 Advanced Examples

### Example 1: Fade-In Effect
Videos automatically fade in using the `fadeInVideo` animation defined in CSS.

### Example 2: Multiple Layers with Blend Modes
```tsx
<MultiLayerVideoBackground
  layers={[
    { src: "/videos/effects/particles.webm", blendMode: "screen", opacity: 0.8 },
    { src: "/videos/effects/glow.webm", blendMode: "overlay", opacity: 0.6 },
    { src: "/videos/effects/shine.webm", blendMode: "lighten", opacity: 0.4 }
  ]}
/>
```

### Example 3: Section-Specific Video
```tsx
<section className="relative h-screen overflow-hidden">
  <video
    src="/videos/hero-background.webm"
    className="video-bg-section"
    autoPlay loop muted playsInline
    style={{ zIndex: -1 }}
  />
  {/* Section content */}
</section>
```

## 🚨 Troubleshooting

### Video Not Playing
1. Check file exists: `public/videos/background.webm`
2. Check browser console for errors
3. Verify WebM format: `ffprobe -show_format output.webm`
4. Check MIME type server headers

### No Transparency Showing
1. Verify video has alpha channel: `ffprobe -show_streams output.webm`
2. Confirm pix_fmt is `yuva420p`
3. Test in different browser

### Poor Performance
1. Reduce video resolution
2. Reduce bitrate: `-b:v 300k`
3. Use fewer layers
4. Preload video: add `preload="auto"`

### Autoplay Not Working
1. Ensure video is muted (browsers block autoplay with audio)
2. Check browser autoplay policies
3. Add `playsInline` for mobile

## 📚 References

- [WebM Specification](https://www.webmproject.org/)
- [VP9 Codec Info](https://developers.google.com/media/vp9)
- [MDN Video Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video)
- [CSS object-fit](https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit)

## ✅ Performance Tips

1. **Use modern VP9 codec** for smaller file sizes
2. **Optimize resolution** to match max viewport size
3. **Compress bitrate** to 300-500kbps for background videos
4. **Cache videos** using HTTP headers
5. **Lazy load** videos when not immediately visible
6. **Use CDN** for video delivery

## 🎬 Integration with Existing Projects

For your existing NEOMART project:

```tsx
// In code/src/pages/Index.tsx
import TransparentVideoBackground from "@/components/TransparentVideoBackground";

export default function Index() {
  return (
    <div className="min-h-screen bg-white" dir="rtl">
      <TransparentVideoBackground 
        src="/videos/background.webm"
        zIndex={-1}
      />
      
      {/* Your existing content */}
      <header className="relative z-10 pt-16">
        {/* ... */}
      </header>
      
      <main className="relative z-10 pb-16">
        {/* ... */}
      </main>
      
      <footer className="relative z-10 py-8">
        {/* ... */}
      </footer>
    </div>
  );
}
```

---

**Questions?** Check the VideoBackgroundExamples.tsx file for detailed usage patterns.
