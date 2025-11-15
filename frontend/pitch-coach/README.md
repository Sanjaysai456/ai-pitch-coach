# AI Pitch Coach - Frontend

A polished React/Vite application for product pitch practice with AI-powered evaluation.

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation & Development

```bash
npm install
npm run dev
```

The app will start at `http://localhost:5173` with mock API enabled by default.

### Build

```bash
npm run build
npm run preview
```

### Testing

```bash
npm run test
```

## Project Structure

```
frontend/pitch-coach/
├── node_modules/          # Dependencies
├── public/                # Static assets
│   ├── placeholder.svg
│   ├── solar-laptop.jpg
│   ├── solar-laptop.png
│   ├── solarlaptop.webp
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── components/
│   │   ├── Dashboard.jsx
│   │   ├── Header.jsx
│   │   ├── HotspotSideModal.jsx
│   │   ├── InvestorModeModal.jsx
│   │   ├── PerformanceReport.jsx
│   │   ├── PitchSession.jsx
│   │   ├── ProductView.jsx
│   │   ├── Sidebar.jsx
│   │   └── StatCard.jsx
│   ├── lib/
│   │   └── fetchWithApi.js
│   ├── styles/
│   │   └── theme.css
│   ├── utils/
│   │   ├── pitchAnalysis.js
│   │   └── validators.js
│   ├── App.css
│   ├── App.jsx
│   ├── config.js
│   ├── index.css
│   └── main.jsx
├── test/
│   ├── e2e/
│   │   └── product-viewer-3d.spec.js
│   ├── HotspotModal.test.jsx
│   ├── mockApi.test.js
│   └── setup.js
├── .env
├── .env.local.sample
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── vitest.config.js
└── README.md
```

## Features

✅ **Interactive Product Visualization** - 2D product image with clickable hotspots  
✅ **Audio Recording** - Browser MediaRecorder API integration  
✅ **AI Evaluation** - Speech-to-text + evaluation metrics  
✅ **Real-Time Feedback** - Score, breakdown, strengths, improvements, missing points  
✅ **Investor Mode** - Practice Q&A with simulated investor questions  
✅ **Mock API** - Fully functional demo without backend  
✅ **Responsive Design** - Works on desktop, tablet, mobile  
✅ **Error Handling** - Graceful microphone permission denial and timeouts  

## Environment Configuration

### Default (.env)

```
VITE_MOCK_MODE=true
VITE_API_BASE=http://localhost:4000
```

### For Backend Integration (.env.local)

```
VITE_MOCK_MODE=false
VITE_API_BASE=http://localhost:4000
```

**Note:** `.env.local` is gitignored. Copy `.env.local.sample` to `.env.local` to get started.

## API Contract

The frontend expects these endpoints:

### POST /api/transcribe
**Request:** multipart/form-data with `audio` file  
**Response (200):**
```json
{
  "transcription": "Your pitch text",
  "filler_count": 3,
  "duration_sec": 8.12
}
```

### POST /api/judge
**Request:**
```json
{
  "hotspotId": "lid",
  "transcription": "Your pitch text"
}
```
**Response (200):**
```json
{
  "score": 82,
  "breakdown": {
    "clarity": 18,
    "persuasion": 17,
    "accuracy": 18,
    "structure": 15,
    "tone": 14
  },
  "strengths": ["Mentioned battery life"],
  "improvements": ["Add price"],
  "highlighted_missing_points": ["thermal safety"]
}
```

### POST /api/investor
**Request:**
```json
{
  "hotspotId": "lid",
  "chatHistory": [
    { "role": "system", "content": "You are a skeptical investor" },
    { "role": "user", "content": "My pitch..." }
  ]
}
```
**Response (200):**
```json
{
  "reply": "How much does it cost per unit?",
  "followUps": ["What is the BOM cost?"]
}
```

## Mock API

When `VITE_MOCK_MODE=true`, the app uses deterministic mock responses:

- **mockTranscribe()** - Returns sample transcriptions with realistic delay (500-1200ms)
- **mockJudge()** - Generates realistic scores (70-95 for good pitches) with breakdown
- **mockInvestor()** - Simulates investor questions specific to the hotspot

Mock responses are seeded by transcription content for consistency across runs.

## Running the Complete Demo

1. **Start in mock mode (default):**
   ```bash
   npm run dev
   ```

2. **Use the app:**
   - Open http://localhost:5173
   - Click a hotspot (e.g., "Solar Lid")
   - Review ideal talking points
   - Click "Record" and speak for ~20s
   - Click "Stop & Analyze"
   - View feedback with score and radar chart
   - Click "Enter Investor Mode" for practice Q&A

3. **To test with backend:**
   - Set `VITE_MOCK_MODE=false` in `.env.local`
   - Ensure backend runs on http://localhost:4000
   - Start frontend: `npm run dev`

## Styling

Built with **TailwindCSS** for modern, responsive UI:

- Cards with soft shadows
- Gradient backgrounds
- Smooth animations and transitions
- Mobile-first responsive design
- Color-coded feedback (green for strengths, blue for improvements, etc.)

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

Requires MediaRecorder API and modern microphone permissions.

## Troubleshooting

### Microphone Access Denied
- Check browser permissions for microphone
- Click "Retry Microphone" button in the app
- Ensure HTTPS in production

### Audio Recording Issues
- Chrome prefers `audio/webm;codecs=opus`
- Other browsers may use fallback MIME types
- Ensure microphone works in other apps first

### Backend Connection Timeouts
- Check backend is running on configured port
- Verify `VITE_API_BASE` environment variable
- Check network connectivity

## Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run test` | Run Vitest suite |
| `npm run lint` | Run ESLint |

## Git Workflow

- Keep `.env.local` gitignored (sensitive data)
- Commit `.env` with default public settings only
- Feature branch: `feature/frontend-*`
- Use semantic commit messages (e.g., `feat(ui): add hotspot animations`)

## Performance Notes

- Recharts RadarChart memoized for re-renders
- Audio chunks streamed to reduce memory usage
- Lazy hotspot modal rendering
- Image optimized for responsive display

## Future Enhancements

- Web Speech API for TTS feedback
- Video recording alongside audio
- Multi-language support
- Pitch history and analytics
- Export reports to PDF

---

**For backend API specifications, see `/API.md` in the repo root.**
