# Hello World by AI

A simple React application that displays "Hello World".

## Installation

To install the dependencies, run:

```bash
npm install
```

## Running the Application

To start the development server, run:

```bash
npm run dev
```

The application will be available at `http://localhost:5173/` (or another port if 5173 is in use).

## Building for Production

To build the application for production, run:

```bash
npm run build
```

The built files will be in the `dist/` directory.

## GitHub Actions Workflow

This repository includes a GitHub Actions workflow that automatically builds, tests, and deploys the application to GitHub Pages.

### Workflow Triggers

The workflow runs on:
- **Push to main branch**: Builds, lints, and deploys to GitHub Pages
- **Pull requests to main**: Builds and lints (no deployment)

### Prerequisites for GitHub Pages Deployment

To enable GitHub Pages deployment, you need to configure the following in your repository settings:

1. Go to **Settings** > **Pages** in your GitHub repository
2. Under **Build and deployment**:
   - **Source**: Select "GitHub Actions"
3. The workflow will automatically deploy to GitHub Pages when you push to the main branch

### Workflow Steps

The workflow performs the following steps:
1. **Checkout code**: Retrieves the latest code from the repository
2. **Setup Node.js**: Installs Node.js version 20
3. **Install dependencies**: Runs `npm ci` to install all dependencies
4. **Lint code**: Runs `npm run lint` to check code quality
5. **Build application**: Runs `npm run build` to create production build
6. **Deploy** (main branch only): Deploys the built application to GitHub Pages

### Viewing Your Deployed Site

Once the workflow completes successfully on the main branch, your site will be available at:
```
https://battyejp.github.io/helloworldbyai/
```

You can view the workflow runs and deployment status in the **Actions** tab of your repository.

