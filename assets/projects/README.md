# Adding Your Own Projects (`assets/projects/`)

1. Drop your project files into this folder (`assets/projects/`):
   - Images: `.jpg`, `.png`, `.webp`, `.svg`, `.gif`
   - Logo animations / videos: `.mp4`, `.webm` (auto-plays silently in a loop)

2. Open `projects.js` in the root folder and add or edit an item in `PROJECTS`:

```js
{
  client: "Company Name",
  title: "Short headline describing the work",
  scope: "Brand Identity · Logo Motion",
  year: "2026",
  description: "One or two concise sentences about what you designed.",
  media: "./assets/projects/your-file.jpg", // or .mp4 / .png / .svg
  bg: "#F6F5EF",      // light (#F6F5EF) or dark (#0C231B) stage background
  ink: "#0C231B",     // text color on this stage
  accent: "#8CFF65",  // progress bar accent color
}
```

As visitors scroll down, each project transitions smoothly into view automatically — no clicking required.
