# Data Management API System

A comprehensive API system for accessing and managing performance, fault, and configuration data with a modern web interface.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?style=flat-square&logo=prisma)
![SQLite](https://img.shields.io/badge/SQLite-3-003B57?style=flat-square&logo=sqlite)

## 🚀 Features

- **Performance Data API**: Track system metrics (CPU, memory, disk, network, etc.)
- **Fault Data API**: Manage system faults, errors, and incidents with severity tracking
- **Config Data API**: Store and retrieve configuration settings
- **Modern Web Interface**: Responsive dashboard with real-time data display
- **RESTful API Design**: Clean, well-documented endpoints
- **Type-Safe**: Full TypeScript implementation
- **Database**: SQLite with Prisma ORM

## 📋 Prerequisites

- **Node.js** 20+ or **Bun** 1+
- **npm** or **bun** package manager
- **Git**

## 🛠️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/data-management-api.git
cd data-management-api
```

### 2. Install Dependencies

Using Bun (recommended):
```bash
bun install
```

Or using npm:
```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env` file:
```env
DATABASE_URL="file:./db/custom.db"
```

### 4. Initialize the Database

```bash
# Create database and apply schema
bun run db:push

# Generate Prisma Client
bun run prisma generate

# (Optional) Seed with sample data
bun prisma/seed.ts
```

## 🎯 Usage

### Development Mode

```bash
bun run dev
```

The application will be available at `http://localhost:3000`

### Production Mode

```bash
# Build the application
bun run build

# Start production server
bun run start
```

## 📚 API Documentation

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for complete API documentation including:

- All available endpoints
- Request/response examples
- Query parameters
- Error handling
- Usage examples in multiple languages

### Quick API Examples

#### Get Performance Data
```bash
curl http://localhost:3000/api/data/performance?metricName=cpu_usage&limit=10
```

#### Create a Fault
```bash
curl -X POST http://localhost:3000/api/data/fault \
  -H "Content-Type: application/json" \
  -d '{
    "faultCode": "ERR-001",
    "faultType": "Memory Leak",
    "severity": "critical",
    "component": "service-a",
    "environment": "production"
  }'
```

#### Get Configuration
```bash
curl http://localhost:3000/api/data/config?category=database&environment=production
```

## 🗄️ Database Schema

### PerformanceData
- Metric name, value, unit, timestamp, source, tags

### FaultData
- Fault code, type, severity, status, component, environment, metadata

### ConfigData
- Config key, value, category, description, environment, active status

See `prisma/schema.prisma` for complete schema definition.

## 🌐 Web Interface

Access the dashboard at `http://localhost:3000`:

- **Performance Tab**: View system metrics and performance data
- **Faults Tab**: Monitor and manage system faults
- **Config Tab**: Manage configuration settings

Features:
- Real-time data refresh
- Color-coded severity and status badges
- Responsive design (mobile & desktop)
- Filtered and paginated views

## 🔧 Available Scripts

```bash
# Development
bun run dev          # Start development server

# Building
bun run build        # Build for production

# Production
bun run start        # Start production server

# Database
bun run db:push      # Push schema to database
bun run db:studio    # Open Prisma Studio (database UI)

# Code Quality
bun run lint         # Run ESLint
```

## 📦 Project Structure

```
.
├── prisma/
│   ├── schema.prisma    # Database schema
│   └── seed.ts          # Sample data seed
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── data/    # API routes
│   │   └── page.tsx     # Main dashboard
│   ├── components/ui/   # shadcn/ui components
│   ├── hooks/           # Custom React hooks
│   └── lib/
│       ├── db.ts        # Prisma client
│       └── utils.ts     # Utilities
├── API_DOCUMENTATION.md # Complete API docs
└── package.json
```

## 🚀 Deployment

### Ubuntu/Debian

See the deployment guide in the project root or follow these steps:

1. Install Node.js/Bun
2. Clone the repository
3. Install dependencies: `bun install`
4. Build: `bun run build`
5. Set up database: `bun run db:push`
6. Run: `bun run start`

For production, set up a systemd service and use Nginx as a reverse proxy.

### Docker (Optional)

```dockerfile
FROM oven/bun:1
WORKDIR /app
COPY package.json bun.lockb ./
RUN bun install
COPY . .
RUN bun run build
EXPOSE 3000
CMD ["bun", "run", "start"]
```

## 🔒 Security Notes

- **Never commit** `.env` files or database files
- The `.gitignore` is configured to exclude sensitive files
- Use environment variables for all configuration
- Implement authentication for production use
- Use HTTPS in production

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is open source and available under your chosen license.

## 📞 Support

For issues, questions, or contributions, please open an issue on GitHub.
