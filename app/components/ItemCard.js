'use client'

import { useState } from 'react'

export default function ItemCard({ item, onUpdate, onDelete }) {
    const [isEditing, setIsEditing] = useState(false)
    const [form, setForm] = useState({
        title: item.title,
        category: item.category,
        isActive: item.isActive
    })

    function handleChange(e) {
        const value = e.target.type === 'checkbox'
            ? e.target.checked
            : e.target.value
        setForm({ ...form, [e.target.name]: value })
    }

    async function handleUpdate() {
        try {
            const res = await fetch(`/api/items/${item._id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            })
            const data = await res.json()
            setIsEditing(false)
            onUpdate()
        } catch (error) {
            console.error('Update failed!')
        }
    }

    async function handleDelete() {
        if (!confirm('Are you sure?')) return
        try {
            await fetch(`/api/items/${item._id}`, {
                method: 'DELETE'
            })
            onDelete()
        } catch (error) {
            console.error('Delete failed!')
        }
    }

    return (
        <div style={{
            border: '1px solid #ddd', padding: '15px',
            borderRadius: '8px', marginBottom: '10px'
        }}>

            {isEditing ? (
                <>
                    {/* Edit Mode */}
                    <input
                        type="text"
                        name="title"
                        value={form.title}
                        onChange={handleChange}
                        style={{
                            padding: '6px', width: '100%',
                            marginBottom: '8px', borderRadius: '4px',
                            border: '1px solid #ddd'
                        }}
                    />
                    <select
                        name="category"
                        value={form.category}
                        onChange={handleChange}
                        style={{
                            padding: '6px', width: '100%',
                            marginBottom: '8px', borderRadius: '4px',
                            border: '1px solid #ddd'
                        }}>
                        <option value="Work">Work</option>
                        <option value="Personal">Personal</option>
                        <option value="Shopping">Shopping</option>
                    </select>
                    <label>
                        <input
                            type="checkbox"
                            name="isActive"
                            checked={form.isActive}
                            onChange={handleChange}
                            style={{ marginRight: '8px' }}
                        />
                        Active
                    </label>
                    <br /><br />
                    <button
                        onClick={handleUpdate}
                        style={{
                            padding: '6px 12px', background: 'green',
                            color: 'white', border: 'none',
                            borderRadius: '4px', marginRight: '8px',
                            cursor: 'pointer'
                        }}>
                        Save 
                    </button>
                    <button
                        onClick={() => setIsEditing(false)}
                        style={{
                            padding: '6px 12px', background: 'gray',
                            color: 'white', border: 'none',
                            borderRadius: '4px', cursor: 'pointer'
                        }}>
                        Cancel
                    </button>
                </>
            ) : (
                <>
                    {/* View Mode */}
                    <h3>{item.title}</h3>
                    <p>Category: {item.category}</p>
                    <p>Status: {item.isActive ? ' Active' : ' Inactive'}</p>
                    <br />
                    <button
                        onClick={() => setIsEditing(true)}
                        style={{
                            padding: '6px 12px', background: '#0070f3',
                            color: 'white', border: 'none',
                            borderRadius: '4px', marginRight: '8px',
                            cursor: 'pointer'
                        }}>
                        Edit 
                    </button>
                    <button
                        onClick={handleDelete}
                        style={{
                            padding: '6px 12px', background: 'red',
                            color: 'white', border: 'none',
                            borderRadius: '4px', cursor: 'pointer'
                        }}>
                        Delete 
                    </button>
                </>
            )}

        </div>
    )
}