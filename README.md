<div align="center">

<p align="center">
  <img src="public/banner.png" alt="Banner" width="100%" />
</p>


# MyClienti 🍕

[![Build and Push Docker Image](https://github.com/mysagra/myclienti/actions/workflows/publish.yml/badge.svg)](https://github.com/mysagra/myclienti/actions/workflows/publish.yml)
[![License: PolyForm Shield 1.0.0](https://img.shields.io/badge/License-PolyForm%20Shield%201.0.0-blue.svg)](https://polyformproject.org/licenses/shield/1.0.0)
[![Next.js](https://img.shields.io/badge/Next.js-16.0-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
</div>

A modern and responsive web application for customer order management during festivals and events. Built with Next.js 16 and React 19, it provides a seamless user experience for menu browsing, cart management, and order submission.

## ✨ Features

- 🍽️ **Interactive Menu** - Browse categories with images and product details
- 🖼️ **Banners** - Promotional carousel driven by the backend (with visibility window)
- 🕒 **Ordering Settings** - Ordering mode (open / scheduled / closed), timezone, currency and table options read from the backend settings
- 🌍 **Multi-language** - Italian and English with i18next, language saved in the browser
- 🚦 **Error Pages** - Dedicated pages for server errors (500), unavailable backend (503), rate limiting (429), order failures and empty menu
- 🔐 **Startup Check** - Verifies `API_URL` and `CLIENTI_API_KEY` against the backend before serving requests
- 🛒 **Dynamic Cart** - Real-time order management with side drawer
- 📱 **Responsive Design** - Optimized for both mobile and desktop devices
- 🎨 **Modern UI** - Clean interface with TailwindCSS and Radix UI
- 🔄 **Real-time Updates** - State synchronization with React Query
- ✅ **Validation** - Forms and data validated with Zod and React Hook Form
- 🐳 **Docker Ready** - Simplified deployment with Docker and Docker Compose

## 🚀 Prerequisites

- **Node.js** 20.x or higher (the Docker image uses Node 22)
- **pnpm** 10.x (recommended) or npm/yarn
- A running **MySagra API** backend and a **WEBAPP API key** created in the admin panel
- **Docker** and **Docker Compose** (optional, for containerized deployment)

## 📦 Installation

### Local Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/mysagra/myclienti.git
   cd myclienti
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.template .env.local
   ```
   
   Edit `.env.local` with your values:
   ```env
   API_URL=https://your-api-url.com
   CLIENTI_API_KEY=your-webapp-api-key
   ```

4. **Start the development server**
   ```bash
   pnpm dev
   ```

5. **Open your browser** at [http://localhost:3034](http://localhost:3034)

### Docker Installation

1. **Clone the repository** (if you haven't already)
   ```bash
   git clone https://github.com/mysagra/myclienti.git
   cd myclienti
   ```

2. **Configure environment variables**
   
   Create a `.env` file in the project root (you can start from `.env.template`):
   ```env
   API_URL=https://your-api-url.com
   CLIENTI_API_KEY=your-webapp-api-key
   ```

3. **Start with Docker Compose**

   The compose file attaches the container to the external `mysagra_default` network (shared with the MySagra backend). Create it first if it doesn't exist:
   ```bash
   docker network create mysagra_default
   ```
   ```bash
   docker compose up -d
   ```

4. **Access the application** at [http://localhost:3034](http://localhost:3034)

## ⚙️ Configuration

### Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `API_URL` | MySagra API backend URL | Yes | - |
| `CLIENTI_API_KEY` | WEBAPP API key created in the MySagra admin panel, sent as `X-API-KEY` | Yes | - |
| `POLICY_COOKIE_URL` | Cookie policy link shown in the footer | No | MySagra policy on `*.mysagra.com`, otherwise hidden |
| `POLICY_PRIVACY_URL` | Privacy policy link shown in the footer | No | MySagra policy on `*.mysagra.com`, otherwise hidden |
| `NODE_ENV` | Runtime environment | No | `production` |

On startup the server checks the configuration: it exits if `API_URL` or `CLIENTI_API_KEY` is missing or if the backend rejects the key. If the backend is not reachable it starts anyway and the key is checked on every request.

### Backend Settings

Ordering behaviour comes from the backend settings (`/api/settings`), not from environment variables:

- **Ordering mode** - `OPEN` (always), `SCHEDULE` (orders can be sent only between `opensAt` and `closesAt`) or `CLOSED` (view-only menu)
- **Timezone / currency** - defaults `Europe/Rome` and `EUR`
- **Table** - required or hidden, number and/or text input, optional maximum table number

### Production Build

```bash
# Local build
pnpm build
pnpm start

# Docker build
docker build -t mysagra-customer-app .
docker run -p 3034:3034 -e API_URL=https://api.example.com -e CLIENTI_API_KEY=your-webapp-api-key mysagra-customer-app
```

## 🛠️ Tech Stack

### Core
- **[Next.js 16](https://nextjs.org/)** - React framework with App Router
- **[React 19](https://react.dev/)** - UI library
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety

### UI & Styling
- **[TailwindCSS 4](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Radix UI](https://www.radix-ui.com/)** - Accessible headless components
- **[Lucide React](https://lucide.dev/)** - Modern icons
- **[Vaul](https://vaul.emilkowal.ski/)** - Drawer components
- **[Sonner](https://sonner.emilkowal.ski/)** - Toast notifications

### Internationalization
- **[i18next](https://www.i18next.com/)** + **[react-i18next](https://react.i18next.com/)** - Italian and English translations

### State Management & Data Fetching
- **[TanStack Query](https://tanstack.com/query/)** - Server state management
- **React Context** - Client state management

### Form & Validation
- **[React Hook Form](https://react-hook-form.com/)** - Form management
- **[Zod](https://zod.dev/)** - Schema validation

### DevOps
- **[Docker](https://www.docker.com/)** - Containerization
- **[GitHub Actions](https://github.com/features/actions)** - CI/CD
- **[GitHub Container Registry](https://ghcr.io)** - Docker image hosting

## 📁 Project Structure

```
myclienti/
├── app/                      # Next.js App Router
│   ├── (login)/             # Login route group (customer and table data)
│   ├── 429/ 500/ 503/       # Error pages (rate limit, server error, unavailable)
│   ├── actions/             # Server actions (cache)
│   ├── api/                 # API Routes
│   │   ├── footer-links/    # Cookie and privacy policy links
│   │   ├── orders/          # Order management
│   │   ├── proxy/uploads/   # Image proxy
│   │   └── settings/        # Backend settings for the client
│   ├── cart/                # Cart page
│   ├── confirmation/        # Order confirmation
│   ├── empty-menu/          # Shown when there are no categories
│   ├── menu/                # Menu and categories
│   ├── order-error/         # Shown when an order can't be sent
│   └── layout.tsx           # Root layout
├── components/              # Reusable React components
│   └── ui/                  # Base UI components
├── context/                 # React Context providers (cart, settings)
├── lib/                     # Utilities, API error handling, ordering schedule
│   └── i18n/                # i18next setup and locales (it, en)
├── schemas/                 # Zod validation schemas
├── services/                # API services
├── instrumentation.ts       # Startup configuration check
└── public/                  # Static assets
```

## 🔧 Available Commands

```bash
# Development
pnpm dev          # Start dev server (port 3034)
pnpm build        # Build for production
pnpm start        # Start production server (port 3034)
pnpm lint         # Lint with ESLint

# Docker
docker compose up -d              # Start containers
docker compose down               # Stop containers
docker compose up -d --build      # Rebuild and start
docker compose logs -f myclienti  # View logs
```

## 🚢 Deployment

### GitHub Container Registry

The project is configured with GitHub Actions for automatic deployment to GitHub Container Registry on every release.

1. **Publish a release** to trigger the automatic build (`API_URL` and `CLIENTI_API_KEY` are passed at runtime, not at build time)
2. **Pull the image**:
   ```bash
   docker pull ghcr.io/mysagra/mysagra-myclienti:latest
   ```

### Manual Deployment

```bash
# Login to GHCR
echo $GITHUB_TOKEN | docker login ghcr.io -u USERNAME --password-stdin

# Build and push
docker build -t ghcr.io/mysagra/mysagra-myclienti:latest .
docker push ghcr.io/mysagra/mysagra-myclienti:latest
```

## 🤝 Contributing

Contributions are welcome! Follow these steps:

1. Fork the project
2. Create a branch for your feature (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is released under the **PolyForm Shield License 1.0.0**. See the [LICENSE.md](LICENSE.md) file for more details.

## 📧 Contact

For questions, suggestions, or support, open an [issue](https://github.com/mysagra/myclienti/issues) on GitHub.

---

Developed with ❤️ for MySagra
