'use client'

import { useState } from 'react'

export default function ItemForm({ onItemAdded }) {
    const [form, setForm] = useState({
        title: '',
        category: 'Work',
        isActive: false
    })
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')

    function handleChange(e) {
        const value = e.target.type === 'checkbox'
            ? e.target.checked
            : e.target.value

        setForm({ ...form, [e.target.name]: value })
    }

    async function handleSubmit(e) {
        e.preventDefault()
        if (!form.title.trim()) {
            setMessage('Title is required!')
            return
        }

        setLoading(true)
        try {
            const res = await fetch('/api/items', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            })
            const data = await res.json()
            setMessage('Item saved! ')
            setForm({ title: '', category: 'Work', isActive: false })
            onItemAdded()
        } catch (error) {
            setMessage('Failed to save! ')
        }
        setLoading(false)
    }

    return (
        <div style={{
            padding: '20px', border: '1px solid #ddd',
            borderRadius: '8px', marginBottom: '20px'
        }}>
            <h2>Add New Item</h2>

            {message && (
                <p style={{ color: message.includes('') ? 'green' : 'red' }}>
                    {message}
                </p>
            )}

            <form onSubmit={handleSubmit}>

                {/* Text Field */}
                <div style={{ marginBottom: '15px' }}>
                    <label>Title:</label>
                    <br />
                    <input
                        type="text"
                        name="title"
                        value={form.title}
                        onChange={handleChange}
                        placeholder="Enter title..."
                        style={{
                            padding: '8px', width: '100%',
                            marginTop: '5px', borderRadius: '4px',
                            border: '1px solid #ddd'
                        }}
                    />
                </div>

                {/* Dropdown */}
                <div style={{ marginBottom: '15px' }}>
                    <label>Category:</label>
                    <br />
                    <select
                        name="category"
                        value={form.category}
                        onChange={handleChange}
                        style={{
                            padding: '8px', width: '100%',
                            marginTop: '5px', borderRadius: '4px',
                            border: '1px solid #ddd'
                        }}>
                        <option value="Work">Work</option>
                        <option value="Personal">Personal</option>
                        <option value="Shopping">Shopping</option>
                    </select>
                </div>

                {/* Checkbox */}
                <div style={{ marginBottom: '15px' }}>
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
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={loading}
                    style={{
                        padding: '10px 20px',
                        background: '#0070f3',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}>
                    {loading ? 'Saving...' : 'Save Item'}
                </button>

            </form>
        </div>
    )
}