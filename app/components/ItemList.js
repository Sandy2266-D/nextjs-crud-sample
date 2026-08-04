'use client'

import { useState, useEffect } from 'react'
import ItemCard from './ItemCard'

export default function ItemList({ refresh }) {
    const [items, setItems] = useState([])
    const [loading, setLoading] = useState(true)

    async function fetchItems() {
        try {
            const res = await fetch('/api/items')
            const data = await res.json()

            console.log('API Response:', data) // ← add this!

            // Safety check — make sure it's array!
            setItems(Array.isArray(data) ? data : [])
            setLoading(false)
        } catch (error) {
            console.error('Failed to fetch!')
            setItems([]) // ← set empty array on error!
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchItems()
    }, [refresh])

    if (loading) return <p>Loading...</p>

    return (
        <div>
            <h2>Items List ({items.length})</h2>
            {items.length === 0
                ? <p>No items yet! Add one!</p>
                : items.map((item) => (
                    <ItemCard
                        key={item._id}
                        item={item}
                        onUpdate={fetchItems}
                        onDelete={fetchItems}
                    />
                ))
            }
        </div>
    )
}