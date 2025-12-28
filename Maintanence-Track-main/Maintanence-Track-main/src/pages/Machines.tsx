import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Badge } from "../components/ui/badge"
import { Button } from "../components/ui/button"
import { ChevronRight } from "lucide-react"
import { useNavigate } from "react-router-dom"

const machines = [
  {
    id: "CNC-01",
    type: "CNC Machine",
    status: "Running",
    lastService: "12 Aug 2025",
    nextService: "12 Sep 2025",
  },
  {
    id: "LATHE-02",
    type: "Lathe",
    status: "Maintenance",
    lastService: "01 Aug 2025",
    nextService: "05 Sep 2025",
  },
  {
    id: "PRESS-01",
    type: "Hydraulic Press",
    status: "Overdue",
    lastService: "10 Jul 2025",
    nextService: "10 Aug 2025",
  },
]

export default function Machines() {
  const navigate = useNavigate()

  return (
    <div className="space-y-6">
      {/* PAGE HEADER */}
      <div>
        <h1 className="text-3xl font-semibold">Machines</h1>
        <p className="text-muted-foreground">
          Manage and monitor all production machines
        </p>
      </div>

      {/* MACHINE LIST */}
      <Card>
        <CardHeader>
          <CardTitle>Machine Inventory</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {machines.map((machine) => (
            <div
              key={machine.id}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border rounded-lg p-4 hover:bg-muted"
            >
              {/* LEFT: MACHINE INFO */}
              <div className="space-y-1">
                <p className="font-semibold">{machine.id}</p>
                <p className="text-sm text-muted-foreground">{machine.type}</p>
                <p className="text-sm">
                  Last Service: {machine.lastService} · Next: {machine.nextService}
                </p>
              </div>

              {/* RIGHT: STATUS + ACTION */}
              <div className="flex items-center gap-4">
                <StatusBadge status={machine.status} />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => navigate(`/machines/${machine.id}`)}
                >
                  <ChevronRight />
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

/* ------------------------------
   SUPPORTING COMPONENT
--------------------------------*/

function StatusBadge({ status }: { status: string }) {
  if (status === "Running") {
    return <Badge className="bg-green-600">Running</Badge>
  }

  if (status === "Maintenance") {
    return <Badge className="bg-yellow-500">Maintenance</Badge>
  }

  return <Badge className="bg-red-600">Overdue</Badge>
}