'use client'

import { useState, useMemo, useEffect } from 'react'
import { fetchTables, updateTableStatus, resetTables } from '../lib/api'
import { Table, TableStatus, FilterState } from '@/lib/types'
import { FloorPlan }         from '@/components/floor-plan'
import { TableDetailsModal } from '@/components/table-details-modal'
import { FiltersBar }        from '@/components/filters-bar'
import { OccupancySummary }  from '@/components/occupancy-summary'
import { UtensilsCrossed, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function HostDashboard() {
  const [tables, setTables]               = useState<Table[]>([])
  const [loading, setLoading]             = useState(true)
  const [resetting, setResetting]         = useState(false)
  const [selectedTable, setSelectedTable] = useState<Table | null>(null)
  const [modalOpen, setModalOpen]         = useState(false)
  const [searchQuery, setSearchQuery]     = useState('')
  const [filters, setFilters]             = useState<FilterState>({
    status: 'all', capacity: 'all', tableType: 'all',
  })

  useEffect(() => { loadTables() }, [])

  async function loadTables() {
    setLoading(true)
    try {
      const data = await fetchTables()
      setTables(data)
    } catch (err) {
      console.error('Could not load tables:', err)
    } finally {
      setLoading(false)
    }
  }

  const filteredTables = useMemo(() => {
    return tables.filter((table) => {
      if (searchQuery && !table.tableNumber.toLowerCase().includes(searchQuery.toLowerCase())) return false
      if (filters.status    !== 'all' && table.status    !== filters.status)    return false
      if (filters.tableType !== 'all' && table.tableType !== filters.tableType) return false
      if (filters.capacity  !== 'all') {
        if (filters.capacity === '6+') { if (table.capacity < 6) return false }
        else { if (table.capacity !== parseInt(filters.capacity)) return false }
      }
      return true
    })
  }, [tables, searchQuery, filters])

  const handleTableClick = (table: Table) => {
    setSelectedTable(table)
    setModalOpen(true)
  }

  const handleStatusChange = async (tableId: number, status: TableStatus) => {
    try {
      const updated = await updateTableStatus(tableId, status)
      setTables((prev) => prev.map((t) => (t.id === tableId ? updated : t)))
      setSelectedTable((prev) => (prev?.id === tableId ? updated : prev))
    } catch (err) {
      console.error('Status update failed:', err)
    }
  }

  // Resets statuses in the DB, then refreshes the frontend
  const handleRefresh = async () => {
    setResetting(true)
    setSearchQuery('')
    setFilters({ status: 'all', capacity: 'all', tableType: 'all' })
    try {
      const data = await resetTables()
      setTables(data)
      setSelectedTable(null)
    } catch (err) {
      console.error('Reset failed:', err)
    } finally {
      setResetting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading tables…</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-[1400px] mx-auto space-y-6">

        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10">
              <UtensilsCrossed className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-balance">Table Management</h1>
              <p className="text-sm text-muted-foreground">
                Host Dashboard • {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              </p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={handleRefresh} disabled={resetting}>
            <RefreshCw className={`w-4 h-4 mr-2 ${resetting ? 'animate-spin' : ''}`} />
            {resetting ? 'Resetting…' : 'Reset'}
          </Button>
        </header>

        <OccupancySummary tables={tables} />

        <FiltersBar
          filters={filters}
          onFiltersChange={setFilters}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <div className="h-[540px]">
          <FloorPlan
            tables={filteredTables}
            selectedTable={selectedTable}
            onTableClick={handleTableClick}
          />
        </div>

        <div className="flex items-center justify-center gap-8 py-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-4 rounded border-2 border-transparent bg-secondary" />
            <span className="text-sm text-muted-foreground">Standard</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-4 rounded border-2 border-amber-400 bg-secondary" />
            <span className="text-sm text-muted-foreground">VIP</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-4 rounded border-2 border-cyan-400 bg-secondary" />
            <span className="text-sm text-muted-foreground">Bar</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-4 rounded border-2 border-emerald-400 bg-secondary" />
            <span className="text-sm text-muted-foreground">Patio</span>
          </div>
        </div>

      </div>

      <TableDetailsModal
        table={selectedTable}
        open={modalOpen}
        onOpenChange={setModalOpen}
        onStatusChange={handleStatusChange}
      />
    </div>
  )
}
