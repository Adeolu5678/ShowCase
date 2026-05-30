# AI Agent Developer Handbook: Showcase Integration Standards

Welcome, Agent! You have been tasked with building a new mini-website showcase under this unified portfolio workspace. 

To maintain system integrity and ensure that the root portal and all mini-sites compile and route perfectly under a single Vercel deployment, you **must** strictly adhere to the following architectural standards.

---

## 1. Directory Structure & Naming
- **Directory Placement:** All new showcase projects must live in their own subdirectory at the root of the workspace.
- **Sequential Naming:** Subdirectories must be named sequentially using integers (e.g. `2`, `3`, `4`, etc.).
- **Slug Integrity:** Never use dot-prefixed paths (like `.2`) or custom routing overrides. Vercel restricts dot-prefixed folders for security, which causes 404 errors. Standard integers map cleanly to `https://your-domain.com/2` out-of-the-box.

---

## 2. Sub-Project Bundler Configuration (Crucial)
Because each showcase is hosted under a nested route (e.g., `/2/`), all asset paths (JS, CSS, images) must be loaded relative to that subfolder. By default, bundlers assume a root `/` hosting path, which will break the site.

### For Vite Projects (React / Vue / Svelte / HTML)
You **must** set the `base` property in the sub-project's configuration file (e.g., `2/vite.config.ts` or `2/vite.config.js`):
```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/2/', // 👈 MUST match the subdirectory name with leading/trailing slashes
  plugins: [react()],
});
```

### For Next.js / Nuxt / Astro
If you scaffold using a different framework, configure the base path accordingly:
- **Next.js:** Set `basePath: '/2'` in `next.config.js`.
- **Astro:** Set `base: '/2'` in `astro.config.mjs`.

---

## 3. Root Build Configuration Integration
To automate compilation in Vercel's cloud environment, you must integrate your build steps into the parent workspace.

### Step A: Update `package.json` at the Root
Add the dependency installation and build script for your project, then append it to the main `build` script.

1. Add your sub-project's build script:
   ```json
   "build:2": "npm --prefix 2 install && npm --prefix 2 run build",
   ```
2. Append `npm run build:2` to the root `build` script:
   ```json
   "build": "vite build && npm run build:1 && npm run build:2 && node scripts/assemble.js",
   ```

### Step B: Update the Assembly Script
Modify `scripts/assemble.js` to ensure your built assets are copied into the unified `dist` folder:

1. Define the source and destination paths:
   ```javascript
   const src2Dir = path.join(rootDir, '2', 'dist'); // Or 'build'/'out' depending on framework
   const dest2Dir = path.join(rootDir, 'dist', '2');
   ```
2. Add the assembly copy task:
   ```javascript
   // Copy Showcase 2
   if (fs.existsSync(src2Dir)) {
     fs.mkdirSync(dest2Dir, { recursive: true });
     fs.cpSync(src2Dir, dest2Dir, { recursive: true });
     console.log(`✨ Successfully integrated showcase 2!`);
   } else {
     console.warn(`⚠️ Warning: Showcase 2 build directory not found at ${src2Dir}`);
   }
   ```

---

## 4. Root Page Integration
Once your showcase is building, you must link it on the primary cover homepage so users can enter the experience.

- **File to Edit:** [src/App.tsx](file:///c:/Projects/ApplicationDevelopment/Showcase/src/App.tsx)
- **Action:** Replace an "Under Construction / Initializing" card or append a new card inside the `<main className="portal-grid">` grid.
- **Card Format:**
  ```tsx
  <a href="/2/" className="project-card glass-panel toonhub col-6">
    <div className="card-glow" />
    
    <div className="card-top">
      <span className="project-index">PROJECT // 02</span>
      <span className="status-badge">
        <span className="status-dot" />
        Live Deployment
      </span>
    </div>

    <div className="project-info">
      <h2 className="project-title">[Showcase Title]</h2>
      <p className="project-desc">
        [Insert a 2-3 sentence description detailing the core visual concept, technology stack, and interactive features].
      </p>
      
      <div className="tag-list">
        <span className="tag">React 19</span>
        <span className="tag">Vite</span>
        <span className="tag">Vanilla CSS</span>
      </div>

      <div className="launch-action">
        <span>Enter Showcase</span>
        <ArrowRight size={16} strokeWidth={2.5} />
      </div>
    </div>
  </a>
  ```

---

## 5. Verification Checklist (Local Verification)
Before finalizing your task, you must run the following check:
1. Run `npm run build` in the workspace root. Confirm that the terminal displays successful builds for the cover page and all nested projects.
2. Confirm that the root `dist/` folder contains:
   - `index.html` (homepage)
   - `assets/` (homepage styles & scripts)
   - `1/` (Showcase 1 files)
   - `2/` (Your Showcase 2 files)
3. Confirm that `dist/2/index.html` references its assets starting with `/2/assets/...`.

---

## 6. Visual Design & Layout Standards
- **Lean Footers Enforced:** To maintain a snappy, premium, and balanced visual ending on all showpieces, all nested sites **must** maintain a lean footer (using compact paddings like `py-6` or similar) wherever possible. Taller footers should only be utilized if they are explicitly dictated by the website's creative specifications.
