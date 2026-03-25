// app/api/favorites/[id]/route.ts

import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Favorite from '@/models/Favorite'

// DELETE /api/favorites/:id — Supprime un favori
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB()

    const { id } = await params
    const deleted = await Favorite.findByIdAndDelete(id)

    if (!deleted) {
      return NextResponse.json(
        { success: false, error: 'Favori introuvable' },
        { status: 404 }
      )
    }

    return NextResponse.json(
      { success: true, message: 'Favori supprimé' },
      { status: 200 }
    )
  } catch (error) {
    console.error('DELETE /api/favorites/:id error:', error)
    return NextResponse.json(
      { success: false, error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}