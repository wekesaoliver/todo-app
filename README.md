# Todo App

A simple, modern Todo application built with vanilla JavaScript, bundled via Webpack. It features projects, todos, and basic persistence using browser storage.

## Features
- **Projects and Todos**: Organize todos under projects
- **Persistent storage**: Saves to browser storage
- **Bundled with Webpack**: Fast dev server and production build
- **Zero framework**: Clean, framework-agnostic JavaScript and CSS

## Tech stack
- **JavaScript (ES6+)**
- **Webpack 5**, **webpack-dev-server**
- **HTMLWebpackPlugin**, **style-loader**, **css-loader**

## Getting started

### Prerequisites
- Node.js and npm installed

### Install dependencies
```bash
npm install
```

### Run in development
Starts a local dev server with hot reload.
```bash
npm start
```
The app will open in your default browser. If it doesn’t, visit `http://localhost:8080`.

### Build for production
Outputs an optimized bundle to `dist/`.
```bash
npm run build
```

## Project structure
```text
.
├─ src/
│  ├─ index.html       # HTML template used by HtmlWebpackPlugin
│  ├─ index.js         # App entry point (configured in webpack)
│  ├─ ui.js            # UI rendering and interactions
│  ├─ project.js       # Project model/utilities
│  ├─ todo.js          # Todo model/utilities
│  ├─ storage.js       # Local storage helpers
│  └─ style.css        # App styles
├─ dist/               # Build output (generated)
├─ webpack.config.js   # Webpack configuration
├─ package.json        # Scripts and dependencies
└─ README.md
```

## Configuration
Key build settings live in `webpack.config.js`:
- **entry**: `./src/index.js`
- **output**: bundles to `dist/bundle.js`
- **devServer**: serves from `dist/` with HMR
- **plugins**: uses `HtmlWebpackPlugin` with `src/index.html`
- **loaders**: `style-loader` and `css-loader` for `.css`

## Troubleshooting
- If `npm start` doesn’t auto-open, navigate to `http://localhost:8080`.
- After changing dependencies, re-run `npm install`.
- If the dev server port is busy, stop the other process or set a different port via `--port`.

## License
ISC

## Links
- Repository: `https://github.com/wekesaoliver/todo-app`
