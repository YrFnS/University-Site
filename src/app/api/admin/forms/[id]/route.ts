import { db } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const item = await db.form.findUnique({ where: { id }, include: { submissions: true } })
    if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(item)
  } catch (error) { return NextResponse.json({ error: 'Failed to fetch form' }, { status: 500 }) }
}
export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await request.json()
    const item = await db.form.update({ where: { id }, data: body })
    return NextResponse.json(item)
  } catch (error) { return NextResponse.json({ error: 'Failed to update form' }, { status: 500 }) }
}
export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    await db.form.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (error) { return NextResponse.json({ error: 'Failed to delete form' }, { status: 500 }) }
}
