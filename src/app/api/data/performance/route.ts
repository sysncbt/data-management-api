import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const metricName = searchParams.get('metricName')
    const source = searchParams.get('source')
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')
    const limit = parseInt(searchParams.get('limit') || '100')
    const offset = parseInt(searchParams.get('offset') || '0')

    const where: any = {}

    if (metricName) {
      where.metricName = {
        contains: metricName,
      }
    }

    if (source) {
      where.source = {
        contains: source,
      }
    }

    if (startDate || endDate) {
      where.timestamp = {}
      if (startDate) {
        where.timestamp.gte = new Date(startDate)
      }
      if (endDate) {
        where.timestamp.lte = new Date(endDate)
      }
    }

    const [data, total] = await Promise.all([
      db.performanceData.findMany({
        where,
        orderBy: {
          timestamp: 'desc',
        },
        take: limit,
        skip: offset,
      }),
      db.performanceData.count({ where }),
    ])

    return NextResponse.json({
      success: true,
      data,
      pagination: {
        total,
        limit,
        offset,
        hasMore: offset + limit < total,
      },
    })
  } catch (error) {
    console.error('Error fetching performance data:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch performance data',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const {
      metricName,
      metricValue,
      unit,
      timestamp,
      source,
      tags,
    } = body

    if (!metricName || metricValue === undefined) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields: metricName, metricValue',
        },
        { status: 400 }
      )
    }

    const performanceData = await db.performanceData.create({
      data: {
        metricName,
        metricValue: parseFloat(metricValue),
        unit,
        timestamp: timestamp ? new Date(timestamp) : new Date(),
        source,
        tags,
      },
    })

    return NextResponse.json({
      success: true,
      data: performanceData,
      message: 'Performance data created successfully',
    })
  } catch (error) {
    console.error('Error creating performance data:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create performance data',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const id = searchParams.get('id')
    const metricName = searchParams.get('metricName')

    if (!id && !metricName) {
      return NextResponse.json(
        {
          success: false,
          error: 'Either id or metricName is required for deletion',
        },
        { status: 400 }
      )
    }

    const where: any = {}
    if (id) {
      where.id = id
    }
    if (metricName) {
      where.metricName = metricName
    }

    const result = await db.performanceData.deleteMany({ where })

    return NextResponse.json({
      success: true,
      deletedCount: result.count,
      message: `Deleted ${result.count} performance data record(s)`,
    })
  } catch (error) {
    console.error('Error deleting performance data:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to delete performance data',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
