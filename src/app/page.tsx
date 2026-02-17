'use client'

import { useEffect, useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Activity, AlertCircle, Settings, RefreshCw, Plus, Trash2 } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

interface PerformanceData {
  id: string
  metricName: string
  metricValue: number
  unit: string | null
  timestamp: string
  source: string | null
  tags: string | null
}

interface FaultData {
  id: string
  faultCode: string
  faultType: string
  severity: string
  description: string | null
  status: string
  timestamp: string
  resolvedAt: string | null
  component: string | null
  environment: string | null
}

interface ConfigData {
  id: string
  configKey: string
  configValue: string
  category: string | null
  description: string | null
  environment: string | null
  isActive: boolean
}

export default function Home() {
  const [performanceData, setPerformanceData] = useState<PerformanceData[]>([])
  const [faultData, setFaultData] = useState<FaultData[]>([])
  const [configData, setConfigData] = useState<ConfigData[]>([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  const fetchData = async () => {
    setLoading(true)
    try {
      const [perfRes, faultRes, configRes] = await Promise.all([
        fetch('/api/data/performance'),
        fetch('/api/data/fault'),
        fetch('/api/data/config')
      ])

      const perf = await perfRes.json()
      const fault = await faultRes.json()
      const config = await configRes.json()

      if (perf.success) setPerformanceData(perf.data || [])
      if (fault.success) setFaultData(fault.data || [])
      if (config.success) setConfigData(config.data || [])

      toast({
        title: 'Data refreshed',
        description: 'All data has been loaded successfully',
      })
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to load data',
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const getSeverityBadge = (severity: string) => {
    const colors = {
      critical: 'bg-red-500 hover:bg-red-600',
      high: 'bg-orange-500 hover:bg-orange-600',
      medium: 'bg-yellow-500 hover:bg-yellow-600',
      low: 'bg-green-500 hover:bg-green-600',
    }
    return colors[severity as keyof typeof colors] || 'bg-gray-500 hover:bg-gray-600'
  }

  const getStatusBadge = (status: string) => {
    const colors = {
      open: 'bg-red-500 hover:bg-red-600',
      in_progress: 'bg-yellow-500 hover:bg-yellow-600',
      resolved: 'bg-green-500 hover:bg-green-600',
      closed: 'bg-gray-500 hover:bg-gray-600',
    }
    return colors[status as keyof typeof colors] || 'bg-gray-500 hover:bg-gray-600'
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Data Management API</h1>
              <p className="text-muted-foreground mt-1">
                Access and manage performance, fault, and configuration data
              </p>
            </div>
            <Button onClick={fetchData} disabled={loading} variant="outline">
              <RefreshCw className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh Data
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <Tabs defaultValue="performance" className="w-full">
          <TabsList className="grid w-full grid-cols-3 lg:w-[400px]">
            <TabsTrigger value="performance" className="flex items-center gap-2">
              <Activity className="h-4 w-4" />
              Performance
            </TabsTrigger>
            <TabsTrigger value="fault" className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4" />
              Faults
            </TabsTrigger>
            <TabsTrigger value="config" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Config
            </TabsTrigger>
          </TabsList>

          <TabsContent value="performance" className="mt-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Performance Data</CardTitle>
                    <CardDescription>
                      System performance metrics and monitoring data
                    </CardDescription>
                  </div>
                  <Button size="sm">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Metric
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border max-h-[600px] overflow-y-auto">
                  <Table>
                    <TableHeader className="sticky top-0 bg-background">
                      <TableRow>
                        <TableHead>Metric Name</TableHead>
                        <TableHead>Value</TableHead>
                        <TableHead>Unit</TableHead>
                        <TableHead>Timestamp</TableHead>
                        <TableHead>Source</TableHead>
                        <TableHead>Tags</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {loading ? (
                        <TableRow>
                          <TableCell colSpan={6} className="text-center py-8">
                            Loading data...
                          </TableCell>
                        </TableRow>
                      ) : performanceData.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                            No performance data available
                          </TableCell>
                        </TableRow>
                      ) : (
                        performanceData.map((item) => (
                          <TableRow key={item.id}>
                            <TableCell className="font-medium">{item.metricName}</TableCell>
                            <TableCell>{item.metricValue.toFixed(2)}</TableCell>
                            <TableCell>{item.unit || '-'}</TableCell>
                            <TableCell>{new Date(item.timestamp).toLocaleString()}</TableCell>
                            <TableCell>{item.source || '-'}</TableCell>
                            <TableCell>{item.tags || '-'}</TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="fault" className="mt-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Fault Data</CardTitle>
                    <CardDescription>
                      System faults, errors, and incidents
                    </CardDescription>
                  </div>
                  <Button size="sm">
                    <Plus className="mr-2 h-4 w-4" />
                    Report Fault
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border max-h-[600px] overflow-y-auto">
                  <Table>
                    <TableHeader className="sticky top-0 bg-background">
                      <TableRow>
                        <TableHead>Fault Code</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Severity</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Component</TableHead>
                        <TableHead>Environment</TableHead>
                        <TableHead>Timestamp</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {loading ? (
                        <TableRow>
                          <TableCell colSpan={7} className="text-center py-8">
                            Loading data...
                          </TableCell>
                        </TableRow>
                      ) : faultData.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                            No fault data available
                          </TableCell>
                        </TableRow>
                      ) : (
                        faultData.map((item) => (
                          <TableRow key={item.id}>
                            <TableCell className="font-medium">{item.faultCode}</TableCell>
                            <TableCell>{item.faultType}</TableCell>
                            <TableCell>
                              <Badge className={getSeverityBadge(item.severity)}>
                                {item.severity}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge className={getStatusBadge(item.status)}>
                                {item.status}
                              </Badge>
                            </TableCell>
                            <TableCell>{item.component || '-'}</TableCell>
                            <TableCell>{item.environment || '-'}</TableCell>
                            <TableCell>{new Date(item.timestamp).toLocaleString()}</TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="config" className="mt-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Configuration Data</CardTitle>
                    <CardDescription>
                      System configuration settings and parameters
                    </CardDescription>
                  </div>
                  <Button size="sm">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Config
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border max-h-[600px] overflow-y-auto">
                  <Table>
                    <TableHeader className="sticky top-0 bg-background">
                      <TableRow>
                        <TableHead>Config Key</TableHead>
                        <TableHead>Value</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Environment</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Description</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {loading ? (
                        <TableRow>
                          <TableCell colSpan={6} className="text-center py-8">
                            Loading data...
                          </TableCell>
                        </TableRow>
                      ) : configData.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                            No configuration data available
                          </TableCell>
                        </TableRow>
                      ) : (
                        configData.map((item) => (
                          <TableRow key={item.id}>
                            <TableCell className="font-medium font-mono text-sm">
                              {item.configKey}
                            </TableCell>
                            <TableCell className="font-mono text-sm max-w-xs truncate">
                              {item.configValue}
                            </TableCell>
                            <TableCell>{item.category || '-'}</TableCell>
                            <TableCell>{item.environment || '-'}</TableCell>
                            <TableCell>
                              <Badge variant={item.isActive ? 'default' : 'secondary'}>
                                {item.isActive ? 'Active' : 'Inactive'}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-muted-foreground text-sm">
                              {item.description || '-'}
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <footer className="border-t bg-card mt-auto">
        <div className="container mx-auto px-4 py-4">
          <p className="text-center text-sm text-muted-foreground">
            Data Management API System • Built with Next.js 16 & Prisma
          </p>
        </div>
      </footer>
    </div>
  )
}
