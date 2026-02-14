# Mood Board App

🔗 **Live:** [View Live](https://rustom-yadav.github.io/mood-board-app)

📂 **Repo:** [GitHub](https://github.com/Rustom-yadav/mood-board-app)

A simple **Destination Mood Board** built with React. It displays a grid of destination images with captions—handy for inspiration or planning trips.

## Features

- Responsive grid layout (3 columns)
- Reusable `MoodBoardItem` components (image + description + optional background color)
- Sample destination images (Pathway, Shore, Grass, Ship, Santorini, Pigeon)
- No build step: React and Babel loaded via CDN

## Tech Stack

- **React** 18 (UMD via CDN)
- **Babel** standalone (JSX in the browser)
- Plain **HTML** and **CSS**

## Project Structure

```
mood-board-app/
├── index.html    # Entry point, loads React/Babel and app
├── index.jsx     # MoodBoard and MoodBoardItem components
├── styles.css    # Layout and card styles
├── README.md
├── LICENSE
└── .gitignore
```

## How to Run

1. **Open in browser**  
   Double-click `index.html` or open it from your file manager.

2. **With a local server (recommended for modules)**  
   From the project folder:

   ```bash
   npx serve .
   ```

   Then open the URL shown (e.g. `http://localhost:3000`).

   Or with Python:

   ```bash
   python -m http.server 8000
   ```

   Then open `http://localhost:8000`.

## License

MIT — see [LICENSE](LICENSE).
