import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Badge } from "../components/ui/badge"
import { Button } from "../components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select"
import { useState } from "react"

const initialTasks = [
  {
    id: 1,
    machine: "CNC-01",
    type: "Preventive",
    status: "Pending",
  },
  {
    id: 2,
    machine: "LATHE-02",
    type: "Corrective",
    status: "In Progress",
  },
]

export default function Tasks() {
  const [tasks, setTasks] = useState(initialTasks)

  function updateStatus(id: number, status: string) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, status } : task))
    )
  }

  return (
    <div className="space-y-6">
      {/* PAGE HEADER */}
      <div>
        <h1 className="text-3xl font-semibold">Maintenance Tasks</h1>
        <p className="text-muted-foreground">
          View and update assigned maintenance work
        </p>
      </div>

      {/* TASK LIST */}
      <div className="grid gap-4">
        {tasks.map((task) => (
          <Card key={task.id}>
            <CardHeader>
              <CardTitle className="flex justify-between items-center">
                <span>{task.machine}</span>
                <StatusBadge status={task.status} />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm">
                Maintenance Type: <strong>{task.type}</strong>
              </p>

              <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
                <Select
                  value={task.status}
                  onValueChange={(value) => updateStatus(task.id, value)}
                >
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="Update Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="In Progress">In Progress</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                  </SelectContent>
                </Select>

                <Button variant="outline">View Details</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------
   SUPPORTING COMPONENT
--------------------------------*/

function StatusBadge({ status }: { status: string }) {
  if (status === "Completed") {
    return <Badge className="bg-green-600">Completed</Badge>
  }

  if (status === "In Progress") {
    return <Badge className="bg-blue-600">In Progress</Badge>
  }

  return <Badge className="bg-yellow-500">Pending</Badge>
}
