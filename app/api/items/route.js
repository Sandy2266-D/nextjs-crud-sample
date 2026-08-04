import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Item from '@/models/Item'

// GET — fetch all items
export async function GET() {
    try {
        console.log('GET called!')
        await connectDB()
        const items = await Item.find()
        return NextResponse.json(items)
    } catch (error) {
        console.error('GET Error:', error.message)
        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        )
    }
}

// POST — create item
export async function POST(request) {
    try {
        console.log('POST method called!')
        await connectDB()
        const body = await request.json()
        console.log('Body:', body)
        const item = await Item.create(body)
        return NextResponse.json(item, { status: 201 })
    } catch (error) {
        console.error('POST Error:', error.message)
        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        )
    }
}