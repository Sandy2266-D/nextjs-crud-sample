import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Item from '@/models/Item'

// PUT — update item
export async function PUT(request, { params }) {
    try {
        await connectDB()
        const { id } = await params
        const body = await request.json()
        const item = await Item.findByIdAndUpdate(
            id,
            body,
            { new: true }
        )
        return NextResponse.json(item)
    } catch (error) {
        console.error(error)
        return NextResponse.json(
            { error: 'Failed to update!' },
            { status: 500 }
        )
    }
}

export async function DELETE(request, { params }) {
    try {
        await connectDB()
        const { id } = await params
        await Item.findByIdAndDelete(id)
        return NextResponse.json(
            { message: 'Deleted successfully!' }
        )
    } catch (error) {
        console.error(error)
        return NextResponse.json(
            { error: 'Failed to delete!' },
            { status: 500 }
        )
    }
}