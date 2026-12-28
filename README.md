# Decision Dashboard

A small decision-making tool that helps turn an overwhelming to-do list into a clear, personal recommendation.

Built with React, TypeScript, and Vite, **Decision Dashboard** lets users add activities, rate what matters about each option, and adjust current priorities. The app then calculates a match score and recommends the option that best fits the moment.

> This project was created as a student learning process: moving from an idea to a practical product, learning through implementation, and improving the experience through repeated iteration.

## Why It Matters

Deciding what to do can be difficult when every option seems equally important. This dashboard makes that decision more transparent by:

- Breaking decisions into understandable factors
- Separating personal priorities from the qualities of each option
- Showing exactly why an activity received its recommendation
- Ranking all options instead of hiding alternatives

The result is not a universal answer. It is a structured way to reflect on a choice and make it based on what matters right now.

## Features

- Add and remove activities
- Rate enjoyment and productivity
- Rate cost, time required, and energy required
- Adjust personal priorities with responsive sliders
- Calculate weighted match scores
- Display the top recommendation and fit breakdown
- Sort every option by match score
- Responsive layout for desktop and mobile
- Accessible labels and keyboard focus states
- Blue visual system with subtle motion and interaction details

## How the Recommendation Works

Each activity receives a score from 1 to 10 across five factors:

- Enjoyment
- Productivity
- Cost
- Time required
- Energy required

For cost, time, and energy, lower values are better. The app reverses those ratings so every fit score follows the same idea: **a higher score is a better fit**.

For each priority, the app calculates:

```text
weightedFit = sum(fitScore × priorityWeight)
matchScore = weightedFit / (totalPriorityWeight × 10)
```

The final score is displayed as a percentage. If all priority weights are set to zero, the app falls back to the average fit across the five factors.

## My Approach

I approached this project as a real product:

1. **Start with the problem** - Students and other users often have too many choices but limited time and energy.
2. **Build a clear model** - I used a small set of factors and weights so the scoring logic is understandable.
3. **Prototype quickly** - React state and TypeScript types made it possible to test ideas while keeping the implementation manageable.
4. **Make the logic visible** - The dashboard shows both the recommendation and the individual fit scores instead of presenting a black box.
5. **Improve the experience** - I focused on hierarchy, responsive behavior, feedback, and a consistent visual style.
6. **Verify and refine** - I used linting and production builds to catch mistakes and confirm that the app remains reliable.

This process taught me that impactful software does not have to solve every problem. A focused tool can be useful when it makes one difficult everyday decision easier to understand.

## Tech Stack

- React 19
- TypeScript
- Vite
- CSS
- ESLint

## Project Structure

```text
src/
├── App.tsx      # Interface, state, and recommendation logic
├── App.css      # Component and layout styles
├── index.css    # Global theme and design variables
├── main.tsx     # React application entry point
└── types.ts     # Activity data type
```

## Run Locally

### Requirements

- Node.js
- npm

### Steps

```powershell
npm install
npm run dev
```

Open the local address printed by Vite, usually `http://localhost:5173`.

## Available Scripts

```powershell
npm run dev    # Start the development server
npm run build  # Type-check and create a production build
npm run lint   # Run ESLint
npm run preview # Preview the production build locally
```

## Production Build

```powershell
npm run build
```

The generated site will be placed in the `dist/` directory.

## GitHub Pages

For a project at `https://github.com/rydezo/decision-dashboard`, add this setting to `vite.config.ts`:

```ts
export default defineConfig({
  base: "/decision-dashboard/",
  plugins: [react()],
})
```

Then deploy the contents of `dist/` using GitHub Pages or a GitHub Actions Pages workflow.

## Future Improvements

- Save activities and priorities in local storage
- Add editable activities
- Support custom decision factors
- Add explanations based on priority tradeoffs
- Add presets for common situations
- Add automated tests for recommendation calculations
- Improve animations and mobile touch interactions

## What I Learned

This project helped connect core programming concepts to a visible, useful outcome:

- Managing application state with React
- Modeling domain data with TypeScript
- Turning a written formula into working code
- Building accessible, reusable interface elements
- Designing responsive layouts
- Iterating from a generic template toward a branded product
- Using build and lint tools to verify implementation quality

## Author

Created by **Ryder Ortiz** as a student project exploring how software, thoughtful design, and simple decision science can create practical impact.