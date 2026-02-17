import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const faultCode = searchParams.get('faultCode')
    const faultType = searchParams.get('faultType')
    const severity = searchParams.get('severity')
    const status = searchParams.get('status')
    const component = searchParams.get('component')
    const environment = searchParams.get('environment')
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')
    const limit = parseInt(searchParams.get('limit') || '100')
    const offset = parseInt(searchParams.get('offset') || '0')

    const where: any = {}

    if (faultCode) {
      where.faultCode = {
        contains: faultCode,
      }
    }

    if (faultType) {
      where.faultType = {
        contains: faultType,
      }
    }

    if (severity) {
      where.severity = severity
    }

    if (status) {
      where.status = status
    }

    if (component) {
      where.component = {
        contains: component,
      }
    }

    if (environment) {
      where.environment = {
        contains: environment,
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
      db.faultData.findMany({
        where,
        orderBy: {
          timestamp: 'desc',
        },
        take: limit,
        skip: offset,
      }),
      db.faultData.count({ where }),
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
    console.error('Error fetching fault data:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch fault data',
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
      faultCode,
      faultType,
      severity,
      description,
      status,
      timestamp,
      resolvedAt,
      component,
      environment,
      metadata,
    } = body

    if (!faultCode || !faultType || !severity) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields: faultCode, faultType, severity',
        },
        { status: 400 }
      )
    }

    const validSeverities = ['critical', 'high', 'medium', 'low']
    if (!validSeverities.includes(severity)) {
      return NextResponse.json(
        {
          success: false,
          error: `Invalid severity. Must be one of: ${validSeverities.join(', ')}`,
        },
        { status: 400 }
      )
    }

    const validStatuses = ['open', 'in_progress', 'resolved', 'closed']
    if (status && !validStatuses.includes(status)) {
      return NextResponse.json(
        {
          success: false,
          error: `Invalid status. Must be one of: ${validStatuses.join(', ')}`,
        },
        { status: 400 }
      )
    }

    const faultData = await db.faultData.create({
      data: {
        faultCode,
        faultType,
        severity,
        description,
        status: status || 'open',
        timestamp: timestamp ? new Date(timestamp) : new Date(),
        resolvedAt: resolvedAt ? new Date(resolvedAt) : null,
        component,
        environment,
        metadata,
      },
    })

    return NextResponse.json({
      success: true,
      data: faultData,
      message: 'Fault data created successfully',
    })
  } catch (error) {
    console.error('Error creating fault data:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create fault data',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required parameter: id',
        },
        { status: 400 }
      )
    }

    const body = await request.json()
    const { status, resolvedAt } = body

    const updateData: any = {}
    if (status) {
      const validStatuses = ['open', 'in_progress', 'resolved', 'closed']
      if (!validStatuses.includes(status)) {
        return NextResponse.json(
          {
            success: false,
            error: `Invalid status. Must be one of: ${validStatuses.join(', ')}`,
          },
          { status: 400 }
        )
      }
      updateData.status = status
    }

    if (resolvedAt !== undefined) {
      updateData.resolvedAt = resolvedAt ? new Date(resolvedAt) : null
    }

    const faultData = await db.faultData.update({
      where: { id },
      data: updateData,
    })

    return NextResponse.json({
      success: true,
      data: faultData,
      message: 'Fault data updated successfully',
    })
  } catch (error) {
    console.error('Error updating fault data:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to update fault data',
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
    const faultCode = searchParams.get('faultCode')

    if (!id && !faultCode) {
      return NextResponse.json(
        {
          success: false,
          error: 'Either id or faultCode is required for deletion',
        },
        { status: 400 }
      )
    }

    const where: any = {}
    if (id) {
      where.id = id
    }
    if (faultCode) {
      where.faultCode = faultCode
    }

    const result = await db.faultData.deleteMany({ where })

    return NextResponse.json({
      success: true,
      deletedCount: result.count,
      message: `Deleted ${result.count} fault data record(s)`,
    })
  } catch (error) {
    console.error('Error deleting fault data:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to delete fault data',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
