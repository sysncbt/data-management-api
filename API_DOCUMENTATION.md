# Data Management API Documentation

A comprehensive API system for accessing and managing performance, fault, and configuration data.

## Overview

This API provides RESTful endpoints to interact with three main data types:
- **Performance Data**: System metrics and monitoring data
- **Fault Data**: System faults, errors, and incidents
- **Config Data**: System configuration settings and parameters

## Database Schema

### PerformanceData Model
| Field | Type | Description |
|-------|------|-------------|
| id | String | Unique identifier |
| metricName | String | Name of the metric (e.g., cpu_usage, memory_usage) |
| metricValue | Float | Numeric value of the metric |
| unit | String? | Unit of measurement (e.g., %, MB/s, ms) |
| timestamp | DateTime | When the metric was recorded |
| source | String? | Source of the metric (e.g., server-1, api-gateway) |
| tags | String? | Comma-separated tags for filtering |

### FaultData Model
| Field | Type | Description |
|-------|------|-------------|
| id | String | Unique identifier |
| faultCode | String | Unique fault code (e.g., ERR-001) |
| faultType | String | Type of fault (e.g., Memory Leak, Connection Timeout) |
| severity | String | Severity level: critical, high, medium, low |
| description | String? | Detailed description of the fault |
| status | String | Status: open, in_progress, resolved, closed |
| timestamp | DateTime | When the fault occurred |
| resolvedAt | DateTime? | When the fault was resolved |
| component | String? | Affected component (e.g., database, auth-service) |
| environment | String? | Environment (e.g., production, staging) |
| metadata | String? | Additional metadata (JSON string) |

### ConfigData Model
| Field | Type | Description |
|-------|------|-------------|
| id | String | Unique identifier |
| configKey | String | Unique configuration key |
| configValue | String | Configuration value |
| category | String? | Category of the config (e.g., database, api, logging) |
| description | String? | Description of the config |
| environment | String? | Environment-specific config (e.g., production) |
| isActive | Boolean | Whether the config is active |

## API Endpoints

### Performance Data

#### Get Performance Metrics
```
GET /api/data/performance
```

**Query Parameters:**
- `metricName` (optional): Filter by metric name (partial match)
- `source` (optional): Filter by source (partial match)
- `startDate` (optional): Filter by start date (ISO 8601 format)
- `endDate` (optional): Filter by end date (ISO 8601 format)
- `limit` (optional, default: 100): Number of results per page
- `offset` (optional, default: 0): Number of results to skip

**Example:**
```bash
# Get all performance data
GET /api/data/performance

# Get CPU usage metrics from server-1
GET /api/data/performance?metricName=cpu_usage&source=server-1

# Get metrics from the last 24 hours
GET /api/data/performance?startDate=2024-01-01T00:00:00Z&endDate=2024-01-02T00:00:00Z

# Get paginated results
GET /api/data/performance?limit=50&offset=0
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "clx...",
      "metricName": "cpu_usage",
      "metricValue": 45.2,
      "unit": "%",
      "timestamp": "2024-01-01T12:00:00.000Z",
      "source": "server-1",
      "tags": "system,monitoring",
      "createdAt": "2024-01-01T12:00:00.000Z",
      "updatedAt": "2024-01-01T12:00:00.000Z"
    }
  ],
  "pagination": {
    "total": 10,
    "limit": 100,
    "offset": 0,
    "hasMore": false
  }
}
```

#### Create Performance Metric
```
POST /api/data/performance
```

**Request Body:**
```json
{
  "metricName": "cpu_usage",
  "metricValue": 45.2,
  "unit": "%",
  "timestamp": "2024-01-01T12:00:00Z",
  "source": "server-1",
  "tags": "system,monitoring"
}
```

**Required Fields:**
- `metricName`: Name of the metric
- `metricValue`: Numeric value

**Optional Fields:**
- `unit`: Unit of measurement
- `timestamp`: ISO 8601 datetime (defaults to now)
- `source`: Source of the metric
- `tags`: Comma-separated tags

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "clx...",
    "metricName": "cpu_usage",
    "metricValue": 45.2,
    "unit": "%",
    "timestamp": "2024-01-01T12:00:00.000Z",
    "source": "server-1",
    "tags": "system,monitoring",
    "createdAt": "2024-01-01T12:00:00.000Z",
    "updatedAt": "2024-01-01T12:00:00.000Z"
  },
  "message": "Performance data created successfully"
}
```

#### Delete Performance Metrics
```
DELETE /api/data/performance
```

**Query Parameters:**
- `id` (optional): Delete by ID
- `metricName` (optional): Delete all metrics with this name

**Example:**
```bash
# Delete by ID
DELETE /api/data/performance?id=clx...

# Delete all CPU usage metrics
DELETE /api/data/performance?metricName=cpu_usage
```

---

### Fault Data

#### Get Faults
```
GET /api/data/fault
```

**Query Parameters:**
- `faultCode` (optional): Filter by fault code (partial match)
- `faultType` (optional): Filter by fault type (partial match)
- `severity` (optional): Filter by severity (critical, high, medium, low)
- `status` (optional): Filter by status (open, in_progress, resolved, closed)
- `component` (optional): Filter by component (partial match)
- `environment` (optional): Filter by environment (partial match)
- `startDate` (optional): Filter by start date
- `endDate` (optional): Filter by end date
- `limit` (optional, default: 100): Results per page
- `offset` (optional, default: 0): Results to skip

**Example:**
```bash
# Get all faults
GET /api/data/fault

# Get critical faults in production
GET /api/data/fault?severity=critical&environment=production

# Get open faults
GET /api/data/fault?status=open
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "clx...",
      "faultCode": "ERR-001",
      "faultType": "Memory Leak",
      "severity": "critical",
      "description": "Memory usage continuously increasing",
      "status": "open",
      "timestamp": "2024-01-01T12:00:00.000Z",
      "resolvedAt": null,
      "component": "service-a",
      "environment": "production",
      "metadata": null,
      "createdAt": "2024-01-01T12:00:00.000Z",
      "updatedAt": "2024-01-01T12:00:00.000Z"
    }
  ],
  "pagination": {
    "total": 6,
    "limit": 100,
    "offset": 0,
    "hasMore": false
  }
}
```

#### Create Fault
```
POST /api/data/fault
```

**Request Body:**
```json
{
  "faultCode": "ERR-001",
  "faultType": "Memory Leak",
  "severity": "critical",
  "description": "Memory usage continuously increasing",
  "status": "open",
  "timestamp": "2024-01-01T12:00:00Z",
  "component": "service-a",
  "environment": "production",
  "metadata": "{}"
}
```

**Required Fields:**
- `faultCode`: Unique fault code
- `faultType`: Type of fault
- `severity`: One of: critical, high, medium, low

**Optional Fields:**
- `description`: Detailed description
- `status`: One of: open, in_progress, resolved, closed (default: open)
- `timestamp`: When the fault occurred (default: now)
- `resolvedAt`: When the fault was resolved
- `component`: Affected component
- `environment`: Environment
- `metadata`: Additional metadata (JSON string)

#### Update Fault Status
```
PATCH /api/data/fault?id={faultId}
```

**Request Body:**
```json
{
  "status": "resolved",
  "resolvedAt": "2024-01-01T14:00:00Z"
}
```

**Optional Fields:**
- `status`: New status (open, in_progress, resolved, closed)
- `resolvedAt`: Resolution timestamp

#### Delete Faults
```
DELETE /api/data/fault
```

**Query Parameters:**
- `id` (optional): Delete by ID
- `faultCode` (optional): Delete by fault code

---

### Config Data

#### Get Configurations
```
GET /api/data/config
```

**Query Parameters:**
- `configKey` (optional): Filter by key (partial match)
- `category` (optional): Filter by category (partial match)
- `environment` (optional): Filter by environment (partial match)
- `isActive` (optional): Filter by active status (true/false)
- `limit` (optional, default: 100): Results per page
- `offset` (optional, default: 0): Results to skip

**Example:**
```bash
# Get all configs
GET /api/data/config

# Get production database configs
GET /api/data/config?category=database&environment=production

# Get only active configs
GET /api/data/config?isActive=true
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "clx...",
      "configKey": "database.max_connections",
      "configValue": "100",
      "category": "database",
      "description": "Maximum number of database connections",
      "environment": "production",
      "isActive": true,
      "createdAt": "2024-01-01T12:00:00.000Z",
      "updatedAt": "2024-01-01T12:00:00.000Z"
    }
  ],
  "pagination": {
    "total": 10,
    "limit": 100,
    "offset": 0,
    "hasMore": false
  }
}
```

#### Create Configuration
```
POST /api/data/config
```

**Request Body:**
```json
{
  "configKey": "app.debug_mode",
  "configValue": "true",
  "category": "application",
  "description": "Enable debug mode",
  "environment": "development",
  "isActive": true
}
```

**Required Fields:**
- `configKey`: Unique configuration key
- `configValue`: Configuration value

**Optional Fields:**
- `category`: Category of the config
- `description`: Description
- `environment`: Environment
- `isActive`: Active status (default: true)

#### Update Configuration
```
PATCH /api/data/config?id={configId}
```

**Or by key:**
```
PATCH /api/data/config?configKey={configKey}
```

**Request Body:**
```json
{
  "configValue": "false",
  "isActive": false
}
```

**Optional Fields:**
- `configValue`: New value
- `category`: New category
- `description`: New description
- `environment`: New environment
- `isActive`: New active status

#### Delete Configuration
```
DELETE /api/data/config
```

**Query Parameters:**
- `id` (optional): Delete by ID
- `configKey` (optional): Delete by key

---

## Error Responses

All endpoints return error responses in the following format:

```json
{
  "success": false,
  "error": "Error message",
  "message": "Detailed error message"
}
```

Common HTTP status codes:
- `200`: Success
- `400`: Bad request (missing/invalid parameters)
- `409`: Conflict (e.g., duplicate config key)
- `500`: Internal server error

---

## Usage Examples

### Using fetch in JavaScript/TypeScript

```typescript
// Get performance data
const response = await fetch('/api/data/performance?metricName=cpu_usage&limit=10')
const result = await response.json()

if (result.success) {
  console.log('Performance data:', result.data)
  console.log('Total records:', result.pagination.total)
}

// Create a new fault
const newFault = await fetch('/api/data/fault', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    faultCode: 'ERR-NEW',
    faultType: 'Test Error',
    severity: 'high',
    description: 'This is a test fault',
    component: 'test-service',
    environment: 'staging'
  })
})

const faultResult = await newFault.json()
console.log('Created fault:', faultResult.data)

// Update a fault status
const updatedFault = await fetch('/api/data/fault?id=' + faultResult.data.id, {
  method: 'PATCH',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    status: 'resolved',
    resolvedAt: new Date().toISOString()
  })
})
```

### Using curl

```bash
# Get performance data
curl "http://localhost:3000/api/data/performance?metricName=cpu_usage&limit=10"

# Create a new performance metric
curl -X POST http://localhost:3000/api/data/performance \
  -H "Content-Type: application/json" \
  -d '{
    "metricName": "memory_usage",
    "metricValue": 75.5,
    "unit": "%",
    "source": "server-1",
    "tags": "system,monitoring"
  }'

# Create a fault
curl -X POST http://localhost:3000/api/data/fault \
  -H "Content-Type: application/json" \
  -d '{
    "faultCode": "ERR-NEW",
    "faultType": "Test Error",
    "severity": "medium",
    "description": "Test fault description",
    "component": "test-service"
  }'

# Update a fault status
curl -X PATCH "http://localhost:3000/api/data/fault?id={faultId}" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "resolved",
    "resolvedAt": "2024-01-01T14:00:00Z"
  }'

# Create a config
curl -X POST http://localhost:3000/api/data/config \
  -H "Content-Type: application/json" \
  -d '{
    "configKey": "feature.new_feature",
    "configValue": "true",
    "category": "feature",
    "description": "Enable new feature",
    "environment": "staging",
    "isActive": false
  }'

# Update a config
curl -X PATCH "http://localhost:3000/api/data/config?configKey=app.debug_mode" \
  -H "Content-Type: application/json" \
  -d '{
    "configValue": "false"
  }'

# Delete data
curl -X DELETE "http://localhost:3000/api/data/performance?id={id}"
curl -X DELETE "http://localhost:3000/api/data/fault?faultCode=ERR-NEW"
curl -X DELETE "http://localhost:3000/api/data/config?configKey=feature.new_feature"
```

---

## Database Management

### Seed Sample Data

To populate the database with sample data:
```bash
bun prisma/seed.ts
```

This will create:
- 10 performance records
- 6 fault records
- 10 config records

### Reset Database

To reset the database and reapply the schema:
```bash
rm db/custom.db
bun run db:push
bun prisma/seed.ts
```

---

## Frontend UI

The application includes a web interface to view and manage data:
- Navigate to `/` to access the dashboard
- Tabs for Performance, Faults, and Config data
- Refresh button to reload data
- Responsive design for mobile and desktop
- Color-coded badges for severity and status

---

## Technical Stack

- **Framework**: Next.js 16 with App Router
- **Database**: SQLite with Prisma ORM
- **UI**: shadcn/ui components with Tailwind CSS
- **TypeScript**: Full type safety
