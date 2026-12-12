# TaskFlow - To-Do List CI/CD Project

A beginner-friendly static To-Do List website used to demonstrate a GitHub Actions pipeline with separate Test, Build, and Deploy jobs.

## Run locally

1. Install Node.js.
2. Open this folder in VS Code.
3. Open the terminal and run:

```bash
npm test
npm run build
```

4. Open `index.html` in a browser, or use the VS Code Live Server extension.

## Features

- Add tasks
- Complete and uncomplete tasks
- Delete tasks
- Filter all, active, and completed tasks
- Save tasks in browser localStorage

## CI/CD pipeline

A push to `main` triggers `.github/workflows/ci-cd.yml`:

1. **Test** runs the automated test cases.
2. **Build** creates the deployable website in `dist/` and uploads it as a GitHub Pages artifact.
3. **Deploy** waits for Build and publishes that artifact to GitHub Pages.

In repository Settings > Pages, set the publishing source to **GitHub Actions**.
