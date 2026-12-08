# To Do App

A simple to-do app built with vanilla HTML, CSS and JavaScript. Tasks are saved in localStorage, so they stay after a page reload.

Live demo: https://bojan-ic.github.io/todo-app/

![To Do App screenshot](docs/screenshot.png)

## About

This is my first exercise in the Building with AI Agents course at Turing College: a small static app built with Claude Code and deployed to GitHub Pages.

## Features

- Add a task by pressing Enter or clicking Add
- Mark a task as done with the checkbox; completed tasks move to the Completed column and get a strikethrough
- Delete a task with the trash icon
- Search tasks as you type
- Light/dark theme toggle (your choice is remembered)
- Tasks are kept across reloads (localStorage)

## Tech stack

- HTML, CSS, JavaScript (no libraries, no build step)
- localStorage for persistence
- GitHub Pages for hosting

## Run locally

1. Clone the repository:
   ```
   git clone https://github.com/bojan-ic/todo-app.git
   ```
2. Open `index.html` in your browser.

## Project structure

```
index.html   # markup
style.css    # styles and light/dark theme
script.js    # app logic and localStorage
```
