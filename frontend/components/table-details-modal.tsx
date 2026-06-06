'use client'

import { Table, TableStatus } from '@/lib/types'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Users, MapPin, Star, StickyNote, Hash } from 'lucide-react'
import { useState } from 'react'

interface TableDetailsModalProps {
  table: Table | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onStatusChange: (tableId: number, status: TableStatus) => void
}

const statusLabels: Record<TableStatus, string> = {
  available: 'Available',
  occupied: 'Occupied',
  reserved: 'Reserved',
  cleaning: 'Cleaning',
}

const statusStyles: Record<TableStatus, string> = {
  available: 'bg-status-available text-foreground',
  occupied: 'bg-status-occupied text-foreground',
  reserved: 'bg-status-reserved text-foreground',
  cleaning: 'bg-status-cleaning text-foreground',
}

const typeLabels: Record<string, string> = {
  standard: 'Standard',
  vip: 'VIP',
  patio: 'Patio',
  bar: 'Bar',
}

const sectionLabels: Record<string, string> = {
  indoor: 'Indoor',
  outdoor: 'Outdoor',
  bar: 'Bar Area',
  patio: 'Patio',
}

export function TableDetailsModal({
  table,
  open,
  onOpenChange,
  onStatusChange,
}: TableDetailsModalProps) {
  const [selectedStatus, setSelectedStatus] = useState<TableStatus | null>(null)

  if (!table) return null

  const handleStatusChange = (value: TableStatus) => {
    setSelectedStatus(value)
  }

  const handleSave = () => {
    if (selectedStatus && selectedStatus !== table.status) {
      onStatusChange(table.id, selectedStatus)
    }
    setSelectedStatus(null)
    onOpenChange(false)
  }

  const handleClose = () => {
    setSelectedStatus(null)
    onOpenChange(false)
  }

  const currentStatus = selectedStatus || table.status

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-secondary">
              <span className="text-lg font-bold">{table.tableNumber}</span>
            </div>
            <div>
              <div className="text-xl">Table {table.tableNumber}</div>
              <Badge className={statusStyles[currentStatus]}>
                {statusLabels[currentStatus]}
              </Badge>
            </div>
          </DialogTitle>
          <DialogDescription className="sr-only">
            Details and status management for table {table.tableNumber}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
              <Users className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Capacity</p>
                <p className="font-semibold">{table.capacity} seats</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
              <Star className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Type</p>
                <p className="font-semibold">{typeLabels[table.tableType]}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
              <MapPin className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Section</p>
                <p className="font-semibold">{sectionLabels[table.section]}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
              <Hash className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Table ID</p>
                <p className="font-semibold">#{table.id}</p>
              </div>
            </div>
          </div>

          {table.notes && (
            <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
              <StickyNote className="w-5 h-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-xs text-muted-foreground">Notes</p>
                <p className="font-medium">{table.notes}</p>
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-medium">Update Status</label>
            <Select value={currentStatus} onValueChange={handleStatusChange}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="available">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-status-available" />
                    Available
                  </div>
                </SelectItem>
                <SelectItem value="occupied">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-status-occupied" />
                    Occupied
                  </div>
                </SelectItem>
                <SelectItem value="reserved">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-status-reserved" />
                    Reserved
                  </div>
                </SelectItem>
                <SelectItem value="cleaning">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-status-cleaning" />
                    Cleaning
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
