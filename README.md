# Portfolio v2.5 (Astro)

My personal developer portfolio, built with Astro to showcase my professional experience, technical projects, and articles on web development. This project also serves as an environment for exploring new technologies, refining development practices, and improving my technical skills.

Check it out: [Adam's Portfolio](https://adamgonzales.netlify.app/)

## About this Project

**Technologies Used:**

- Astro
- TypeScript
- JavaScript (ES6+)
- REST APIs
- Markdown
- JSON
- CSS
- npm

<!-- Colors and combinations returned via JSON API [Color Picker API](https://www.thecolorapi.com/) -->

[Figma design file](https://www.figma.com/file/uMRRCvFNkalcPhBOtRyqXX/Portfolio-v2.5?node-id=2%3A3)

Icons from [Iconify](https://icon-sets.iconify.design/)

Deployed via [Netlify](https://www.netlify.com/)

## Getting Started

This project uses nvm to manage Node.js versions.
The required Node.js version is specified in `.nvmrc`.

```bash
nvm install
nvm use
npm ci
npm run dev
```

The local development server is available at `http://localhost:4321`.

## 🧞 Commands

All commands are run from the project root.

| Command               | Action                                         |
| :-------------------- | :--------------------------------------------- |
| `npm install`         | Install project dependencies                   |
| `npm ci`              | Install dependencies using the lockfile        |
| `npm run dev`         | Start the local dev server at `localhost:4321` |
| `npm run check`       | Run project-wide type checking                 |
| `npm run check:watch` | Continuously check for type errors             |
| `npm run`             | List available project scripts                 |

## Development Workflow

Start the local development server:

```bash
npm run dev
```

To enable continuous type checking during development,
run the following command in a separate terminal:

```bash
npm run check:watch
```

The project uses Astro's strict TypeScript configuration
to improve type safety and maintainability.

The official Astro VS Code extension is recommended
for editor-based diagnostics and IntelliSense.

## 🚀 Deployment

| Command             | Action                                   |
| :------------------ | :--------------------------------------- |
| `npm run build`     | Generate a production build to `./dist/` |
| `npm run preview`   | Preview the production build locally     |
| `ntl deploy`        | Deploy to a unique preview URL           |
| `ntl deploy --prod` | Deploy to production                     |
