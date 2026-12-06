import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { syncToJSON } from '@/lib/cms'

export async function GET(request: Request, props: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await props.params;
    const data = await prisma.teamMember.findUnique({
      where: { id }
    })
    if (!data) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 })
  }
}

export async function PUT(request: Request, props: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await props.params;
    const body = await request.json()
    const data = await prisma.teamMember.update({
      where: { id },
      data: {
        name: body.name,
        role: body.role,
        expertise: body.expertise,
        bio: body.bio,
        image: body.image,
        linkedinUrl: body.linkedinUrl,
        githubUrl: body.githubUrl,
        email: body.email,
        portfolioUrl: body.portfolioUrl,
        published: body.published,
        order: body.order
      }
    })
    try {
      await syncToJSON('team')
    } catch (e) {
      console.warn('syncToJSON(team) skipped:', e)
    }
    return NextResponse.json(data)
  } catch (error: any) {
    console.error('PUT /api/admin/team/[id] error:', error)
    return NextResponse.json({ error: error?.message || 'Failed to update' }, { status: 500 })
  }
}

export async function DELETE(request: Request, props: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await props.params;
    await prisma.teamMember.delete({
      where: { id }
    })
    await syncToJSON('team')
    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error('DELETE /api/admin/team/[id] error:', error)
    return NextResponse.json({ error: error?.message || 'Failed to delete' }, { status: 500 })
  }
}
