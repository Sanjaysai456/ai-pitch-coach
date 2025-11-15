# AI Pitch Coach - AI-Powered Product Pitch Enablement Platform

## Problem Statement

This project aims to build an **AI-powered Product Pitch Enablement Platform** that helps founders and product teams explain their products more clearly and confidently.

### Key Features

- **Interactive Product Visuals**: System uses product visuals (2D/3D models) with interactive hotspots representing different features
- **Voice Recording & Analysis**: Users record their pitch for each feature with speech-to-text conversion
- **AI-Powered Evaluation**: Analyzes clarity, persuasion, technical accuracy, filler words, pacing, and delivery quality
- **Real-Time Feedback**: Provides instant feedback and suggests improved sentences to highlight gaps in explanations
- **Investor Simulation Mode**: AI asks tough follow-up questions and evaluates responses, helping users practice under pressure
- **Admin Dashboard**: Administrators can upload product models, configure hotspots, and set evaluation criteria

### Goal

The platform converts raw product features into a clear, structured, and investor-ready story while training users to deliver their pitch effectively.

## Project Structure

```
ai-pitch-coach/
├── frontend/
│   └── pitch-coach/          # React/Vite frontend application
│       ├── src/
│       │   ├── components/   # React components
│       │   │   ├── Dashboard.jsx
│       │   │   ├── Header.jsx
│       │   │   ├── HotspotSideModal.jsx
│       │   │   ├── InvestorModeModal.jsx
│       │   │   ├── PerformanceReport.jsx
│       │   │   ├── PitchSession.jsx
│       │   │   ├── ProductView.jsx
│       │   │   ├── Sidebar.jsx
│       │   │   └── StatCard.jsx
│       │   ├── lib/          # Utility libraries
│       │   ├── styles/       # CSS and theme files
│       │   │   └── theme.css
│       │   ├── utils/        # Helper functions
│       │   │   └── pitchAnalysis.js
│       │   ├── App.jsx       # Main application component
│       │   └── main.jsx      # React entry point
│       ├── test/             # Test files
│       │   └── e2e/
│       ├── public/           # Static assets
│       └── README.md         # Frontend-specific documentation
└── README.md                 # This file
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Git

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend/pitch-coach
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser to access the Dashboard

### Environment Configuration

- Copy `.env.local.sample` to `.env.local` for production backend integration
- Default mock mode is enabled for demo purposes

## Technologies

### Frontend
- **React 18.3.1** - UI framework
- **Vite 5.4.21** - Build tool and dev server
- **React Router DOM 7.9.6** - Client-side routing
- **Framer Motion 12.23.24** - Animation library
- **TailwindCSS** - Utility-first CSS framework
- **Recharts** - Chart library for radar visualizations
- **Vitest** - Testing framework
- **React Testing Library** - Component testing utilities

### Key Features Implemented
- **Dashboard Landing Page**: Clean, modern dashboard with hero section and feature cards
- **Client-side Routing**: React Router implementation with Dashboard → Product Viewer flow
- **Interactive Product Viewer**: Clickable hotspots with icon-based buttons (no hard-coded text)
- **Advanced Recording Interface**: State machine with live timer, waveform animation, and empty transcript area
- **AI Evaluation System**: Real-time feedback with circular score display and color-coded metrics
- **Investor Simulation Mode**: Slide-in chat panel for Q&A practice (not stacked modal)
- **Responsive Design**: Mobile-optimized with hotspot list toggle on small screens
- **Accessibility Features**: Keyboard shortcuts (spacebar), screen reader support, ARIA labels
- **Smooth Animations**: Framer Motion for modal transitions, card hovers, and panel slides
- **Design System**: Consistent color tokens (#0EA5A4 primary, #7C3AED accent) and typography
- **Mock API Integration**: Seamless switching between mock and real backend modes
- **Comprehensive Test Suite**: Unit tests with Vitest and React Testing Library

## User Flow & Navigation

1. **Dashboard** (`/`) - Landing page with hero section and feature overview
2. **Product Viewer** (`/product/:productId`) - Interactive product with clickable hotspots
3. **Recording Modal** - Feature-specific recording interface with left/right layout
4. **Feedback Display** - AI-powered evaluation with score breakdown
5. **Investor Mode** - Slide-in chat panel for Q&A simulation

### Routes
- `/` - Dashboard (default route)
- `/product/prod_01` - Product Viewer for demo product

## API Contract

The frontend supports both mock and real backend modes:

- `POST /api/transcribe` - Audio file to transcription + metrics
- `POST /api/judge` - Transcription to score + feedback
- `POST /api/investor` - Chat history to investor response

### Environment Variables
- `VITE_MOCK_MODE=true` - Enables mock API responses for development

## Design System

### Color Palette
- **Primary**: `#0EA5A4` (Teal) - Main actions and branding
- **Accent**: `#7C3AED` (Purple) - Secondary actions and highlights
- **Neutral Dark**: `#0F172A` - Headings and strong text
- **Neutral Light**: `#F8FAFC` - Background and subtle elements
- **Danger**: `#EF4444` - Error states and warnings

### Typography
- **Font Family**: Inter (Google Fonts)
- **Headings**: Inter 700 (Bold)
- **Body**: Inter 400 (Regular)
- **Sizes**: `text-xl` for headings, `text-base` for body, `text-sm` for captions

### Component Patterns
- **Cards**: `bg-white rounded-2xl shadow-md p-6`
- **Buttons**: `bg-[#0EA5A4] hover:bg-[#0EA5A4]/80 text-white rounded-lg`
- **Modals**: `fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50`
- **Spacing**: 16px base (`p-4`), 24px card padding (`p-6`)

## Accessibility Features

- **Keyboard Navigation**: Spacebar toggles recording, full keyboard support
- **Screen Reader Support**: ARIA labels, live regions for dynamic content
- **Mobile Optimization**: Touch-friendly hotspots with fallback list view
- **Color Contrast**: WCAG-compliant color combinations
- **Focus Management**: Proper focus indicators and tab order

## Testing

Run tests with:
```bash
npm test
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## Future Enhancements

- **Backend Integration**: Real API endpoints for speech-to-text and AI evaluation
- **Multi-Product Support**: Dynamic product loading and management
- **3D Model Support**: WebGL-based 3D product visualization
- **Admin Dashboard**: Product upload, hotspot configuration, and evaluation criteria management
- **User Authentication**: Account creation, login, and session management
- **Progress Tracking**: User performance analytics and improvement metrics
- **Advanced Features**: Rehearsal script generation, pitch comparison, and team collaboration
- **Performance Optimization**: Bundle splitting, lazy loading, and caching strategies
