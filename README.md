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

## Commit Message Convention

This project follows [Conventional Commits](https://www.conventionalcommits.org/)
with custom types for visual styling and editorial content.

### Format

```text
type(scope): description
```

The scope is optional and identifies the area of the application
affected by the change.

### Commit Types

| Type       | Purpose                                               |
| ---------- | ----------------------------------------------------- |
| `feat`     | Introduce new functionality                           |
| `fix`      | Resolve incorrect behavior                            |
| `refactor` | Improve existing code without changing functionality  |
| `css`      | Make intentional visual styling changes               |
| `style`    | Format code without changing its meaning              |
| `content`  | Update website copy, articles, or editorial assets    |
| `docs`     | Update developer documentation                        |
| `chore`    | Perform routine project maintenance                   |
| `test`     | Add or update tests                                   |
| `perf`     | Improve performance                                   |
| `build`    | Modify build configuration or tooling                 |
| `ci`       | Modify continuous integration or deployment workflows |

### Common Scopes

Scopes identify the component, feature, or area of the application
affected by a change. Prefer consistent, descriptive, kebab-case
names over individual file names, CSS selectors, or function names.

| Scope           | Area of responsibility                             |
| --------------- | -------------------------------------------------- |
| `homepage`      | Homepage structure and section arrangement         |
| `hero`          | Homepage introduction and primary calls to action  |
| `navigation`    | Header navigation and mobile menu behavior         |
| `footer`        | Footer content and functionality                   |
| `blog`          | Article listings, templates, and publishing        |
| `case-studies`  | Case study content, listings, and presentation     |
| `experience`    | Professional experience page                       |
| `work-history`  | Employment history and job descriptions            |
| `about`         | About page and personal introduction               |
| `brand-button`  | Reusable button component                          |
| `icons`         | Reusable icon components                           |
| `components`    | Shared UI components                               |
| `layout`        | Layout patterns, containers, and alignment         |
| `utilities`     | Shared helper functions and utility classes        |
| `tokens`        | Design tokens, colors, typography, and spacing     |
| `types`         | Shared TypeScript types and interfaces             |
| `accessibility` | Cross-cutting accessibility improvements           |
| `seo`           | Metadata, structured data, and search optimization |
| `resume`        | Resume file and download functionality             |
| `deps`          | Project dependencies                               |
| `readme`        | README documentation                               |

This list is not exhaustive. Additional scopes may be introduced
as the application evolves. Omit the scope when a change does not
belong to a specific area.

### Guidelines

- Use lowercase, kebab-case scopes.
- Use imperative verbs such as add, update, remove, fix, or improve.
- Keep subject lines concise and descriptive.
- Classify changes by their purpose rather than the technology used.
- Keep commits focused on a single logical change.
- Use a commit body when additional context is necessary.

### Examples

```text
feat(case-studies): add homepage case study listing
fix(navigation): prevent layout shift when locking scroll
refactor(blog): introduce shared post types
css(hero): refine button spacing
content(blog): rename Developer Diaries to Technical Writing
docs(readme): document development workflow
```
