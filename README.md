# Pathfinder Frontend

> Side project from March 2025. A prototype, not maintained. The API lives in [pathfinder](https://github.com/Krugo-D/pathfinder).

Pathfinder is an AI router platform that provides intelligent routing of prompts to different models based on content, cost optimization, and performance requirements.

## Features

- **Dashboard**: Monitor your AI usage, costs, and performance metrics
- **API Keys Management**: Create, view, and revoke API keys for integration
- **Usage Statistics**: Track your AI model usage with detailed breakdowns by model, application, and time period
- **AI Router**: Route prompts to the optimal AI model based on content, cost, and performance

## Tech Stack

- **React**: UI library for building the frontend
- **TypeScript**: Type-safe JavaScript
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework
- **React Router**: Routing library for React
- **Vitest/React Testing Library**: Testing framework

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/Krugo-D/pathfinder-fe.git
cd pathfinder-fe

# Install dependencies
npm install

# Start the development server
npm run dev
```

The application will be available at `http://localhost:5173`.

## Development

### Project Structure

```
pathfinder-fe/
├── public/             # Static assets
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Page components
│   ├── services/       # API and other services
│   ├── contexts/       # React contexts
│   ├── hooks/          # Custom React hooks
│   ├── utils/          # Utility functions
│   ├── types/          # TypeScript type definitions
│   ├── tests/          # Test utilities
│   ├── App.tsx         # Main app component
│   └── main.tsx        # Entry point
├── .gitignore          # Git ignore file
├── package.json        # Project dependencies
├── tsconfig.json       # TypeScript configuration
├── vite.config.ts      # Vite configuration
└── TESTING.md          # Testing documentation
```

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm test

# Run tests in watch mode
npm run test:watch
```

## Testing

We follow a Test-Driven Development (TDD) approach. See [TESTING.md](./TESTING.md) for detailed information about our testing strategy and how to write tests.

## Testing Pre-commit Hooks
This line was added to test the pre-commit hooks functionality.

## Deployment

The application is deployed using Vercel with continuous integration:

1. Push changes to the main branch
2. Vercel automatically builds and deploys the application
3. Tests are run during the CI/CD pipeline

## API Integration

The frontend connects to the Pathfinder API for all data operations. Two modes are available:

- **Production API**: `https://api.pathfinder.ai` 
- **Development API**: `http://localhost:3000`

For local development without a backend, the application can use mock data by toggling the "Use Mock Data" option in the UI.

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a pull request

Please make sure all tests pass before submitting a pull request.

## License

This project is licensed under the MIT License - see the LICENSE file for details. 