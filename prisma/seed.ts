import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting database seed...')

  // Seed Performance Data
  console.log('Seeding performance data...')
  const performanceMetrics = [
    { metricName: 'cpu_usage', metricValue: 45.2, unit: '%', source: 'server-1', tags: 'system,monitoring' },
    { metricName: 'memory_usage', metricValue: 62.8, unit: '%', source: 'server-1', tags: 'system,monitoring' },
    { metricName: 'disk_usage', metricValue: 78.5, unit: '%', source: 'server-1', tags: 'storage,monitoring' },
    { metricName: 'response_time', metricValue: 120.5, unit: 'ms', source: 'api-gateway', tags: 'performance,api' },
    { metricName: 'throughput', metricValue: 1250.0, unit: 'req/min', source: 'api-gateway', tags: 'performance,api' },
    { metricName: 'error_rate', metricValue: 0.02, unit: '%', source: 'api-gateway', tags: 'errors,monitoring' },
    { metricName: 'cpu_usage', metricValue: 52.1, unit: '%', source: 'server-2', tags: 'system,monitoring' },
    { metricName: 'memory_usage', metricValue: 71.3, unit: '%', source: 'server-2', tags: 'system,monitoring' },
    { metricName: 'network_in', metricValue: 1024.5, unit: 'MB/s', source: 'load-balancer', tags: 'network,monitoring' },
    { metricName: 'network_out', metricValue: 856.2, unit: 'MB/s', source: 'load-balancer', tags: 'network,monitoring' },
  ]

  for (const metric of performanceMetrics) {
    await prisma.performanceData.create({
      data: {
        ...metric,
        timestamp: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000), // Random time in last 24h
      },
    })
  }
  console.log(`Created ${performanceMetrics.length} performance records`)

  // Seed Fault Data
  console.log('Seeding fault data...')
  const faults = [
    {
      faultCode: 'ERR-001',
      faultType: 'Memory Leak',
      severity: 'critical',
      description: 'Memory usage continuously increasing in service A',
      status: 'open',
      component: 'service-a',
      environment: 'production',
    },
    {
      faultCode: 'ERR-002',
      faultType: 'Connection Timeout',
      severity: 'high',
      description: 'Database connection timeouts occurring frequently',
      status: 'in_progress',
      component: 'database',
      environment: 'production',
    },
    {
      faultCode: 'WARN-001',
      faultType: 'High CPU Usage',
      severity: 'medium',
      description: 'CPU usage above 80% for extended periods',
      status: 'open',
      component: 'worker-pool',
      environment: 'staging',
    },
    {
      faultCode: 'ERR-003',
      faultType: 'Disk Space Low',
      severity: 'high',
      description: 'Disk space below 10% threshold',
      status: 'resolved',
      component: 'server-1',
      environment: 'production',
      resolvedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    },
    {
      faultCode: 'WARN-002',
      faultType: 'Slow Response Time',
      severity: 'low',
      description: 'API response times slightly above SLA',
      status: 'open',
      component: 'api-gateway',
      environment: 'development',
    },
    {
      faultCode: 'ERR-004',
      faultType: 'Authentication Failed',
      severity: 'critical',
      description: 'Multiple authentication failures detected',
      status: 'in_progress',
      component: 'auth-service',
      environment: 'production',
    },
  ]

  for (const fault of faults) {
    await prisma.faultData.create({
      data: {
        ...fault,
        timestamp: new Date(Date.now() - Math.random() * 48 * 60 * 60 * 1000), // Random time in last 48h
      },
    })
  }
  console.log(`Created ${faults.length} fault records`)

  // Seed Config Data
  console.log('Seeding config data...')
  const configs = [
    {
      configKey: 'app.name',
      configValue: 'My Application',
      category: 'application',
      description: 'Application name displayed in UI',
      environment: null,
      isActive: true,
    },
    {
      configKey: 'app.version',
      configValue: '2.1.0',
      category: 'application',
      description: 'Current application version',
      environment: null,
      isActive: true,
    },
    {
      configKey: 'database.max_connections',
      configValue: '100',
      category: 'database',
      description: 'Maximum number of database connections',
      environment: 'production',
      isActive: true,
    },
    {
      configKey: 'database.max_connections.staging',
      configValue: '50',
      category: 'database',
      description: 'Maximum number of database connections',
      environment: 'staging',
      isActive: true,
    },
    {
      configKey: 'api.rate_limit',
      configValue: '1000',
      category: 'api',
      description: 'API rate limit per minute',
      environment: 'production',
      isActive: true,
    },
    {
      configKey: 'cache.ttl',
      configValue: '3600',
      category: 'cache',
      description: 'Cache time-to-live in seconds',
      environment: null,
      isActive: true,
    },
    {
      configKey: 'logging.level',
      configValue: 'info',
      category: 'logging',
      description: 'Logging level',
      environment: 'production',
      isActive: true,
    },
    {
      configKey: 'logging.level.development',
      configValue: 'debug',
      category: 'logging',
      description: 'Logging level',
      environment: 'development',
      isActive: true,
    },
    {
      configKey: 'feature.new_ui',
      configValue: 'true',
      category: 'feature',
      description: 'Enable new UI features',
      environment: 'staging',
      isActive: false,
    },
    {
      configKey: 'notification.email.enabled',
      configValue: 'true',
      category: 'notification',
      description: 'Enable email notifications',
      environment: null,
      isActive: true,
    },
  ]

  for (const config of configs) {
    await prisma.configData.create({
      data: config,
    })
  }
  console.log(`Created ${configs.length} config records`)

  console.log('Database seed completed successfully!')
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
