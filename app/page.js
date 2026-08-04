'use client'

import { useState } from 'react'
import ItemForm from './components/ItemForm'
import ItemList from './components/ItemList'

export default function Home() {
  const [refresh, setRefresh] = useState(0)

  function handleItemAdded() {
    setRefresh(prev => prev + 1)
  }

  return (
    <div style={{
      maxWidth: '600px',
      margin: '0 auto', padding: '20px'
    }}>
      <h1>📋 Item Manager</h1>
      <ItemForm onItemAdded={handleItemAdded} />
      <ItemList refresh={refresh} />
    </div>
  )
}