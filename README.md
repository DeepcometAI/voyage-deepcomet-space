# Voyage Website

The official website for Voyage — a modern systems and application language built directly on the CLR.

**Live URL:** [https://voyage.deepcomet.space](https://voyage.deepcomet.space)
**Language repo:** [https://github.com/voyage-org/voyage-lang](https://github.com/voyage-org/voyage-lang)

## Tech Stack

- **Framework:** [Nuxt 4](https://nuxt.com/) with Vue 3 & TypeScript
- **Styling:** [TailwindCSS](https://tailwindcss.com/)
- **Deployment:** [GitHub Pages](https://pages.github.com/) via GitHub Actions
- **Custom Domain:** `voyage.deepcomet.space`

## Project Structure

```
app/
├── components/         # Reusable Vue components
│   ├── AnimatedButton.vue
│   ├── AnimatedCard.vue
│   ├── CometBackground.vue
│   ├── FloatingOrbs.vue
│   ├── ScrollReveal.vue
│   ├── TextGlitch.vue
│   └── TextTypewriter.vue
├── layouts/
│   └── default.vue     # Site layout with nav & footer
├── pages/              # File-based routing
│   ├── index.vue       # Homepage
│   ├── about.vue
│   ├── projects.vue    # Core Technology / Parser Progress
│   ├── roadmap.vue
│   ├── contact.vue
│   ├── docs/
│   │   ├── index.vue        # Documentation hub
│   │   ├── voyage-intro.vue
│   │   ├── compiler.vue
│   │   └── spec.vue
│   └── blog/
│       ├── index.vue   # Blog listing
│       └── parser-milestone.vue
public/
├── CNAME               # Custom domain config
└── robots.txt
```

## Setup

Install dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

Open `http://localhost:3000` in your browser.

## Build & Deploy

### Local Production Build

```bash
pnpm generate    # Static site generation
pnpm preview     # Preview the build locally
```

### Automatic Deployment

Pushing to the `main` branch triggers the GitHub Actions workflow (`.github/workflows/deploy.yml`) which builds and deploys to GitHub Pages automatically.

## DNS Configuration

To use the custom domain `voyage.deepcomet.space`, add these **A records** at your domain registrar:

| Type | Host                    | Value              |
|------|-------------------------|--------------------|
| A    | voyage.deepcomet.space  | 185.199.108.153    |
| A    | voyage.deepcomet.space  | 185.199.109.153    |
| A    | voyage.deepcomet.space  | 185.199.110.153    |
| A    | voyage.deepcomet.space  | 185.199.111.153    |

Or use a **CNAME** record pointing to `yourusername.github.io`.

## License

© 2026 Voyage, a Deepcomet AI project. All rights reserved.
