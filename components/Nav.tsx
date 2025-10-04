'use client'
import React from 'react'
import Link from 'next/link'
import { Input } from './ui/input'
import { Search,Bell } from 'lucide-react'

const Nav = () => {
  return (
    <nav className='flex items-center justify-between'>
      {/* logo */}
      <Link href="/">Project Manager</Link>
      {/* other nav items */}
      <div className='flex items-center gap-2'>
      <div className="relative w-full max-w-sm">
      {/* Search Icon */}
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      
      {/* Input Field */}
      <Input
        type="text"
        placeholder="Search..."
        className="pl-9" // Add padding so text doesn’t overlap icon
      />
    </div>
    <Bell/>
      </div>
    </nav>
  )
}

export default Nav