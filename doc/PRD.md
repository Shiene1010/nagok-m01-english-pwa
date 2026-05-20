# Product Requirements Document (PRD)

## 1. System Intent & Scope
- **Project Identity**: `nagok-m01-english-pwa`
- **Target Segment**: 1st-grade middle school students at Nakok and parents managing local exam revisions.
- **Platform Strategy**: Dual Deployment Layer.
  1. **Apps in Toss**: Executed as a native container binary via `.ait` package tracking [💬].
  2. **Standalone PWA**: Executed as an installable Progressive Web App directly on mobile devices via a Vercel hosting node [💬].

## 2. Branding & Geometric Metrics (TDS Engine)
- **Primary Colorway**: Toss Blue (`#3182F6`) for critical interaction triggers and focal components.
- **Layout Scheme**: Heavy Text (`#191F28`), Label Gray (`#4E5968`), Underlay Base (`#F2F4F6`), Element Cards (`#FFFFFF`).
- **Surface Shapes**: Rounded contours matching the Toss Design System (TDS). Interactive elements require `rounded-xl`, while master view containers apply `rounded-3xl`. Tight layout structures are forbidden.

## 3. Product Features & Cash Monetization Loop
- **Local Data Parse**: Zero cloud server database footprint. Term 1 lesson components (Lessons 1 to 4) are hardcoded into static structures.
- **Audio Synthesis (🔊)**: Local window Web Speech API calls invoking native English narration (`en-US`) at a modified pace (`0.9 speed`) for intermediate language learning.
- **Monetization Intercept (🔒)**: An immutable conversion checkpoint hardcoded at sentence index state 3.
- **Ad Framework Bridge**: Hook directly into the active `window.toss.showRewardAd` layer [💬]. Upon verification of a successful 30-second video view (`onSuccess`), release the final segment of the target lesson dataset.
