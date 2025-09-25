'use client'
import { WorkerType } from '@/types/workers'
import Image from 'next/image'
import { useState, useEffect } from 'react'

export default function WorkersPage() {
  const [workersData, setWorkersData] = useState<WorkerType[]>([])
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await import('../../workers.json')
        setWorkersData(response.default)
      } catch (error) {
        console.error('Failed to load workers:', error)
      }
    }
    loadData()
  }, [])


  const filteredWorkers = workersData
    .filter((worker) => worker.pricePerDay > 0 && worker.id !== null)
    .filter((worker) =>
      worker.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => a.name.localeCompare(b.name))

  return (
    <main className="container mx-auto px-4 py-8 bg-black">
      <h1 className="text-3xl font-bold mb-6 text-center text-white">
        Our Workers
      </h1>
<div className="flex justify-center mb-8">
  <input
    type="text"
    placeholder="Search workers by name..."
    value={searchQuery}
    onChange={(e) => setSearchQuery(e.target.value)}
    className="w-full max-w-md px-4 py-2 rounded-lg border border-gray-300 bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
</div>


      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {filteredWorkers.map((worker: WorkerType) => (
          <div
            key={worker.id}
            className="relative rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow duration-300"
          >
            <div className="w-full h-48 relative">
              <Image
                src={worker.image}
                alt={worker.name}
                fill
                className="object-cover"
                priority={worker.id <= 10}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
              <h2 className="text-lg font-semibold">{worker.name}</h2>
              <p className="text-sm">{worker.service}</p>
              <p className="mt-1 font-medium text-sm">
                ₹{Math.round(worker.pricePerDay * 1.18)} / day
              </p>
            </div>
          </div>
        ))}
      </div>

  
      {filteredWorkers.length === 0 && (
        <p className="text-center text-gray-400 mt-6">
          No workers found matching “{searchQuery}”
        </p>
      )}
    </main>
  )
}
