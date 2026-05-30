# ⚡ AI Resume Tailor

An AI-powered web app that tailors your resume and generates cover letters based on job descriptions.

## Features

- **Resume Tailoring** — AI rewrites your resume to match any job description using relevant keywords
- **Cover Letter Generator** — Personalized, professional cover letters in seconds
- **AI Tips** — Get 5-7 specific actionable tips to improve your application
- **Copy & Download** — Export your tailored documents instantly

## Tech Stack

- Pure HTML, CSS, JavaScript (no framework needed)
- Anthropic Claude API (`claude-sonnet-4-20250514`)

## Setup

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/ai-resume-tailor.git
cd ai-resume-tailor
```

### 2. Configure API Key

The app calls the Anthropic API via the browser. You need a proxy server to avoid exposing your API key.

**Option A: Use a local proxy (recommended)**
```bash
# Install simple proxy
npm install -g local-cors-proxy

# Run with your API key
ANTHROPIC_API_KEY=your_key_here node proxy.js
```

**Option B: Update the API_URL in app.js** to point to your backend.

### 3. Run the app
```bash
# Simply open index.html in your browser
open index.html

# Or use a local server
npx serve .
```

## File Structure
```
ai-resume-tailor/
├── index.html      # Main UI
├── style.css       # Styling
├── app.js          # Logic + API calls
└── README.md
```

## Usage

1. Paste the **Job Description** in the left panel
2. Paste your **current Resume** below it
3. Click **"Tailor My Resume"**
4. View your tailored resume, cover letter, and tips in the right panel

## Screenshots

The app features a dark, modern UI with:
- Purple gradient accents
- Tabbed output (Resume / Cover Letter / Tips)
- Copy & Download buttons

---
Made with ❤️ using Claude AI
