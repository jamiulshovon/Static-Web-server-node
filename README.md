# 🌐 Static File Server

A static file server built with **pure Node.js** — no Express, no frameworks, zero dependencies.

Serves HTML, CSS, JavaScript, JSON, and image files from a `public/` directory.

## ✨ Features

- 🌐 Serves any static file (HTML, CSS, JS, images)
- 📂 Automatic `index.html` for root URL
- 🎯 Content-Type detection based on file extension
- ❌ 404 handling for missing files
- 🎨 Includes a sample styled website with live clock
- 📦 Zero dependencies — 100% built-in Node.js modules

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Modules:** `http`, `fs`, `path`
- **Dependencies:** None

## 🚀 Usage

```bash
git clone https://github.com/jamiulshovon/Static-Web-server-node.git
cd Static-Web-server-node
node static.js
```

Then open **http://localhost:3000** in your browser.

## 📁 Project Structure

```
static-file-server/
├── static.js            # HTTP server (serves files from public/)
├── public/
│   ├── index.html       # Homepage
│   ├── about.html       # About page
│   ├── css/
│   │   └── style.css    # Styles
│   └── js/
│       └── app.js       # Client-side JavaScript
├── package.json
├── .gitignore
└── README.md
```

## 🧠 Concepts Used

| Concept | Where Used |
|---|---|
| `http.createServer()` | Creates the web server |
| `fs.readFile()` | Reads static files |
| `path.join()` / `path.extname()` | Builds paths & detects file types |
| Content-Type headers | Maps `.html` → `text/html`, `.css` → `text/css`, etc. |
| Error handling | Returns 404 for missing files |

## 📄 License

MIT
