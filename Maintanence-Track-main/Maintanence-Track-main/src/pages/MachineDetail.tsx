import { useParams } from "react-router-dom"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Badge } from "../components/ui/badge"

export default function MachineDetail() {
  const { id } = useParams()

  // Mock data (replace with API call later)
  const machine = {
    id,
    type: "CNC Machine",
    status: "Running",
    lastService: "12 Aug 2025",
    nextService: "12 Sep 2025",
  }

  return (
    <div className="space-y-6">
      {/* PAGE HEADER */}
      <div>
        <h1 className="text-3xl font-semibold">Machine: {machine.id}</h1>
        <p className="text-muted-foreground">Detailed machine information</p>
      </div>

      {/* MACHINE OVERVIEW */}
      <Card>
        <CardHeader>
          <CardTitle>Overview</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm text-muted-foreground">Machine Type</p>
            <p className="font-medium">{machine.type}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Status</p>
            <StatusBadge status={machine.status} />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Last Service</p>
            <p>{machine.lastService}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Next Service</p>
            <p>{machine.nextService}</p>
          </div>
        </CardContent>
      </Card>

      {/* MAINTENANCE HISTORY */}
      <Card>
        <CardHeader>
          <CardTitle>Maintenance History</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <HistoryRow date="12 Aug 2025" note="Routine preventive maintenance" />
          <HistoryRow date="12 Jul 2025" note="Lubrication and inspection" />
          <HistoryRow date="12 Jun 2025" note="Bearing replacement" />
        </CardContent>
      </Card>

      {/* BREAKDOWN LOG */}
      <Card>
        <CardHeader>
          <CardTitle>Breakdown Log</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p className="text-muted-foreground">No major breakdowns reported.</p>
        </CardContent>
      </Card>
    </div>
  )
}

/* ------------------------------
   SUPPORTING COMPONENTS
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

function HistoryRow({ date, note }: { date: string; note: string }) {
  return (
    <div className="flex justify-between">
      <span>{note}</span>
      <span className="text-muted-foreground">{date}</span>
    </div>
  )
}
