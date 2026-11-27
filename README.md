# Before I Forget
A local beginner Flask project for preserving illustrated memories.

## Run on Mac (VS Code terminal)
1. Open the extracted before-i-forget folder in VS Code.
2. Run `python3 -m venv .venv`.
3. Run `source .venv/bin/activate`.
4. Run `python3 -m pip install -r requirements.txt`.
5. Run `python3 app.py`.
6. Open http://127.0.0.1:5001 in your browser. Stop with Ctrl+C.

## Files
- app.py: Flask routes, reading and writing JSON.
- templates/index.html: page and Jinja loop for memories.
- static/style.css: layout and colours.
- static/draw.js: drawing, erasing, undo and form submission.
- memories.json: saved entries (starts empty).

New concepts: Canvas API, pointer events, image data URLs, JSON persistence and Jinja templates. The canvas converts drawings to PNG data strings so no image database is required.

This is a local prototype, not a public-ready service. Before hosting publicly add moderation, reporting, deletion, request limits, secure storage and concurrency-safe database persistence. Do not publish real submissions without consent.
