[README (1).md](https://github.com/user-attachments/files/36484421/README.1.md)
# Archa P R | BCA Student Portfolio

A personal portfolio website for a first-year BCA student at Jain University Kochi.
Built with only **HTML5, CSS3 and vanilla JavaScript**. No frameworks and no libraries.

> **Important:** every achievement, certificate, project link and activity in this site is a
> **sample placeholder**. Replace them with your own genuine details before sharing the site.

## Folder structure

```
portfolio/
├── index.html        page structure (all sections)
├── css/style.css     colours, layout, animations, dark mode
├── js/script.js      your data + all interactivity
├── images/           put your profile photo and certificate images here
├── resume.pdf        add your own resume (needed for the Download button)
└── README.md         this file
```

## How to run

1. Extract the zip.
2. Double-click `index.html`. It opens in any modern browser (Chrome, Edge, Firefox, Safari).
3. Optional: in VS Code, install the **Live Server** extension, right-click `index.html`, and choose
   "Open with Live Server" to see changes instantly as you edit.

## Features

- Responsive layout for mobile, tablet and desktop, with a hamburger menu on small screens
- Smooth scrolling and active-section highlighting in the navigation bar
- Typing animation in the hero section
- Moving background shapes in Twilight shades
- Scroll-reveal animations
- Dark and light mode (your choice is remembered)
- Achievements section with six category filters
- Flip-style project cards (hover, click or press Enter)
- Skills you can remove with the × button
- Certificate preview window
- Contact form with validation
- Back-to-top button

## How to customise

### 1. Your data: `js/script.js` (top of the file)

Each list is an array where **one line = one card**. Delete a line to remove a card,
or copy a line to add one. The comment above each array shows the order of the fields.

| Array          | What it controls                                    | Field order                                      |
|----------------|-----------------------------------------------------|--------------------------------------------------|
| `skills`       | Skill groups and chips                              | group name → list of skills                      |
| `achievements` | Achievement cards                                   | category, title, description, date, link         |
| `projects`     | Project cards                                       | title, description, technologies, (links added automatically) |
| `certs`        | Certificate cards and preview window                | title, organisation, date                        |
| `activities`   | Workshops and activities timeline                   | title, type, date                                |

- **Achievement categories** are: Academic, Programming, Projects, Technical Events, Learning, Leadership.
  Use the exact names so the filter buttons work, or invent your own and a new button appears.
- Use `""` for a link you don't have. The "View link" button is hidden when it is empty.
- Remove the word `SAMPLE:` from a title once the entry is real. The sample warning then disappears.
- **Project links:** the GitHub and Live Demo URLs are set by the line ending
  `.map(p => [...p, "https://github.com/...", "https://..."])`.
  For different links per project, write the two URLs at the end of each project line instead.
- **Typing animation text:** edit the `phrases` list.
- **Background shapes:** change `count`, `symbols` or `shades` in the `makeShapes` function.

### 2. Personal details: `index.html`

Search for these placeholders and replace them:

| Search for                        | Replace with                          |
|-----------------------------------|---------------------------------------|
| `your-username`                   | your GitHub username                  |
| `your-profile`                    | your LinkedIn profile name            |
| `your.email@example.com`          | your real email (also in `script.js`) |
| `(edit)` and `20XX`               | your own text and years               |
| About Me cards                    | your own story, goals and aspirations |
| Education timeline                | your school, marks and graduation year|

### 3. Profile photo

In `index.html`, replace the `<div class="photo" ...>` block with:

```html
<img class="photo-img" src="images/profile.jpg" alt="Archa P R">
```

Then add this to `css/style.css`:

```css
.photo-img{width:260px;height:260px;border-radius:50%;object-fit:cover;box-shadow:var(--shadow);border:6px solid var(--bg);position:relative;z-index:1}
```

### 4. Resume

Save your resume as `resume.pdf` in the same folder as `index.html`.

### 5. Colours

All colours are variables at the top of `css/style.css`:

| Variable      | Colour    | Use                          |
|---------------|-----------|------------------------------|
| `--bg`        | `#F3CCDE` | page background              |
| `--bg2`       | `#D6A8C4` | secondary background         |
| `--accent`    | `#BA88AE` | primary accent               |
| `--accent2`   | `#9E6899` | secondary accent             |
| `--text`      | `#5B3765` | main text                    |
| `--muted`     | `#47034E` | headings and muted text      |
| `--tint` `--rose` `--mauve` `--plum` `--deep` | extra shades | variety in cards, chips, shapes |

Change a value once and it updates everywhere. The dark-mode colours are in the
`[data-theme="dark"]` block just below.

## Notes

- **Contact form:** a static website cannot send email by itself. The form checks the fields, then
  opens your email app with the message filled in. To receive messages directly, you would need a
  backend or a form service.
- **Removed skills:** removing a skill with × lasts only until the page is refreshed. To remove it
  permanently, delete it from the `skills` list in `script.js`.
- **Putting it online:** you can host the folder for free with GitHub Pages
  (create a repository, upload the files, then enable Pages in the repository settings).

## Accessibility

Semantic HTML, `alt`/`aria` labels, keyboard-friendly controls, visible focus outlines, and
reduced-motion support for people who turn off animations.
