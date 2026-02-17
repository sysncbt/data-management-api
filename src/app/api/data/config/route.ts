import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const configKey = searchParams.get('configKey')
    const category = searchParams.get('category')
    const environment = searchParams.get('environment')
    const isActive = searchParams.get('isActive')
    const limit = parseInt(searchParams.get('limit') || '100')
    const offset = parseInt(searchParams.get('offset') || '0')

    const where: any = {}

    if (configKey) {
      where.configKey = {
        contains: configKey,
      }
    }

    if (category) {
      where.category = {
        contains: category,
      }
    }

    if (environment) {
      where.environment = {
        contains: environment,
      }
    }

    if (isActive !== null && isActive !== undefined && isActive !== '') {
      where.isActive = isActive === 'true'
    }

    const [data, total] = await Promise.all([
      db.configData.findMany({
        where,
        orderBy: {
          configKey: 'asc',
        },
        take: limit,
        skip: offset,
      }),
      db.configData.count({ where }),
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
    console.error('Error fetching config data:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch config data',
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
      configKey,
      configValue,
      category,
      description,
      environment,
      isActive,
    } = body

    if (!configKey || configValue === undefined) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields: configKey, configValue',
        },
        { status: 400 }
      )
    }

    const existingConfig = await db.configData.findUnique({
      where: { configKey },
    })

    if (existingConfig) {
      return NextResponse.json(
        {
          success: false,
          error: 'Config key already exists. Use PATCH to update.',
        },
        { status: 409 }
      )
    }

    const configData = await db.configData.create({
      data: {
        configKey,
        configValue: String(configValue),
        category,
        description,
        environment,
        isActive: isActive !== undefined ? Boolean(isActive) : true,
      },
    })

    return NextResponse.json({
      success: true,
      data: configData,
      message: 'Configuration data created successfully',
    })
  } catch (error) {
    console.error('Error creating config data:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create config data',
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
    const configKey = searchParams.get('configKey')

    if (!id && !configKey) {
      return NextResponse.json(
        {
          success: false,
          error: 'Either id or configKey is required for update',
        },
        { status: 400 }
      )
    }

    const body = await request.json()
    const { configValue, category, description, environment, isActive } = body

    const where: any = id ? { id } : { configKey }
    const updateData: any = {}

    if (configValue !== undefined) {
      updateData.configValue = String(configValue)
    }

    if (category !== undefined) {
      updateData.category = category
    }

    if (description !== undefined) {
      updateData.description = description
    }

    if (environment !== undefined) {
      updateData.environment = environment
    }

    if (isActive !== undefined) {
      updateData.isActive = Boolean(isActive)
    }

    const configData = await db.configData.update({
      where,
      data: updateData,
    })

    return NextResponse.json({
      success: true,
      data: configData,
      message: 'Configuration data updated successfully',
    })
  } catch (error) {
    console.error('Error updating config data:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to update config data',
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
    const configKey = searchParams.get('configKey')

    if (!id && !configKey) {
      return NextResponse.json(
        {
          success: false,
          error: 'Either id or configKey is required for deletion',
        },
        { status: 400 }
      )
    }

    const where: any = {}
    if (id) {
      where.id = id
    }
    if (configKey) {
      where.configKey = configKey
    }

    const result = await db.configData.deleteMany({ where })

    return NextResponse.json({
      success: true,
      deletedCount: result.count,
      message: `Deleted ${result.count} config data record(s)`,
    })
  } catch (error) {
    console.error('Error deleting config data:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to delete config data',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
