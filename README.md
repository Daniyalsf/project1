# Apex DevOps Dashboard

A premium, modern DevOps Monitoring & Management Dashboard web application designed to demonstrate DevOps best practices including automated testing, Docker containerization, and automated CI/CD pipeline verification.

## 🚀 Features

- **Real-Time System Metrics**: Interactive visual tracking of simulated server resources (CPU, Memory, and Network load) using smooth transitions and animated bars.
- **Container Orchestration Manager**: Virtual interactive control panel to start, stop, and reboot containers (e.g. `nginx-web-server`, `node-api-gateway`, etc.) with simulated Docker latency, status transitions, and dynamic badges.
- **Console Log Streamer**: Simulated matrix-green console output displaying timestamps, container lifecycle messages, and system level logs.
- **Responsive Layout**: Fluid grid design supporting desktop, tablet, and mobile views.
- **Premium Glassmorphism Design**: Sleek dark and light theme toggle utilizing modern typography, HSL tailored variables, and vibrant glowing gradients.

## 🛠️ Tech Stack

- **Frontend**: HTML5, Vanilla CSS3 (Custom properties/variables, flexbox, CSS Grid), JavaScript (ES6 Modules)
- **Testing**: [Vitest](https://vitest.dev/) & [jsdom](https://github.com/jsdom/jsdom)
- **Containerization**: [Docker](https://www.docker.com/) & Nginx (serving static content inside `nginx:alpine`)
- **CI/CD**: GitHub Actions

---

## 🏃 Getting Started

### Option 1: Run with Docker (Recommended)

1. Ensure Docker is running.
2. Spin up the container locally:
   ```bash
   docker-compose up -d
   ```
3. Visit the dashboard at **[http://localhost:8080](http://localhost:8080)**.

### Option 2: Run Local Development & Tests

1. Install Node dependencies:
   ```bash
   npm install
   ```
2. Run the unit test suite:
   ```bash
   npm run test
   ```

---

## 📂 Project Structure

```
├── .github/
│   └── workflows/
│       └── ci-cd.yml      # GitHub Actions CI/CD Pipeline
├── tests/
│   └── dashboard.test.js  # Vitest Unit Tests
├── index.html             # UI Structure
├── styles.css             # Premium Styling (CSS Variables)
├── app.js                 # Metric simulations, event handling, logic
├── Dockerfile             # Nginx static server image config
├── docker-compose.yml     # Local orchestration
├── .gitignore             # Git exclusions
└── README.md              # Project documentation
```

## 🔄 CI/CD Pipeline

The project includes a GitHub Actions CI/CD workflow (`.github/workflows/ci-cd.yml`) that triggers on every push or pull request to the `main` or `master` branches:
1. **Checkout**: Pulls the source code.
2. **Node Setup**: Installs Node 20.
3. **Dependency Check**: Installs npm dependencies cleanly.
4. **Test Suite**: Runs `npm run test` (Vitest unit tests).
5. **Docker Build verification**: Builds the Docker image locally using the `Dockerfile` to confirm it passes without compiling errors.
