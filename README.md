# 💕 Birthday Website — Setup Guide

## 📁 File Structure

```
bazil/
├── index.html        ← Main website
├── style.css         ← All styling
├── app.js            ← All animations & interactions
│
├── music.mp3         ← 🎵 Add your romantic music file here
│
├── video1.mp4        ← 🎥 Add your first video here
├── video2.mp4        ← 🎥 Add your second video here
├── video3.mp4        ← 🎥 Add your third video here
│
├── poster1.jpg       ← 🖼️ Thumbnail for video 1 (optional)
├── poster2.jpg       ← 🖼️ Thumbnail for video 2 (optional)
└── poster3.jpg       ← 🖼️ Thumbnail for video 3 (optional)
```

---

## 🛠️ How to Run

### Option A — Python (recommended, no install needed)
```bash
cd /Users/theerdhasjoy/Applications/bazil
python3 -m http.server 8080
```
Then open → **http://localhost:8080**

### Option B — Node (if you have it)
```bash
npx serve .
```

> ⚠️ Do NOT open `index.html` directly as a file (`file://`) — videos and audio may be blocked by the browser. Always use a local server.

---

## ✏️ Personalisation Checklist

### 🎵 Background Music
- Drop any `.mp3` file named `music.mp3` into the folder
- Recommended: soft piano, lo-fi romantic, ambient
- Free sources: [pixabay.com/music](https://pixabay.com/music), [freemusicarchive.org](https://freemusicarchive.org)

### 🎥 Videos (3 required)
- Rename your videos to `video1.mp4`, `video2.mp4`, `video3.mp4`
- Edit the captions in `index.html` (look for `caption-title` and `caption-sub`)

### 💌 Love Letter
- Open `index.html`, find the `letter-body` section
- Replace the `<p class="letter-line">` paragraphs with your own words
- Change the date in `.letter-date` and the signature in `.letter-signature`

### 🎨 Her Name in the Closing
- Find `closing-name` in `index.html` and change `My Love` to her name

### 🖼️ Video Posters
- Add `poster1.jpg`, `poster2.jpg`, `poster3.jpg` — these show as thumbnail before the video plays

---

## ✨ Features Built-In
- ✅ Animated particle starfield (hero section)
- ✅ Floating hearts throughout
- ✅ Smooth scroll-triggered reveals on every element
- ✅ Parallax hero effect on scroll
- ✅ Video hover preview (muted) + click to play (unmuted)
- ✅ Love letter line-by-line fade-in on scroll
- ✅ SVG handwriting stroke divider animation
- ✅ Letter sparkle particles
- ✅ Timeline with staggered dot animations
- ✅ Closing section with heart particle canvas
- ✅ Candle flicker animation
- ✅ Background music with mute/unmute toggle
- ✅ Fully responsive (mobile + desktop)
