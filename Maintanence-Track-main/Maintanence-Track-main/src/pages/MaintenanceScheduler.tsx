import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select"
import { Badge } from "../components/ui/badge"

export default function MaintenanceScheduler() {
  const [machine, setMachine] = useState("")
  const [type, setType] = useState("Preventive")
  const [date, setDate] = useState("")

  function handleSchedule() {
    if (!machine || !date) return alert("Please fill all fields")

    // Mock submit (replace with API)
    alert(`Maintenance scheduled for ${machine} on ${date} (${type})`)
  }

  return (
    <div className="space-y-6">
      {/* PAGE HEADER */}
      <div>
        <h1 className="text-3xl font-semibold">Maintenance Scheduler</h1>
        <p className="text-muted-foreground">
          Plan and manage preventive or corrective maintenance
        </p>
      </div>

      {/* SCHEDULER FORM */}
      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle>Schedule Maintenance</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            placeholder="Machine ID (e.g. CNC-01)"
            value={machine}
            onChange={(e) => setMachine(e.target.value)}
          />

          <Select value={type} onValueChange={setType}>
            <SelectTrigger>
              <SelectValue placeholder="Maintenance Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Preventive">Preventive</SelectItem>
              <SelectItem value="Corrective">Corrective</SelectItem>
            </SelectContent>
          </Select>

          <Input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <Button onClick={handleSchedule} className="w-full">
            Schedule
          </Button>
        </CardContent>
      </Card>

      {/* UPCOMING SCHEDULED MAINTENANCE */}
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Scheduled Maintenance</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <ScheduleRow machine="CNC-01" date="12 Sep 2025" type="Preventive" />
          <ScheduleRow machine="LATHE-02" date="15 Sep 2025" type="Corrective" />
        </CardContent>
      </Card>
    </div>
  )
}

/* ------------------------------
   SUPPORTING COMPONENT
--------------------------------*/

function ScheduleRow({
  machine,
  date,
  type,
}: {
  machine: string
  date: string
  type: string
}) {
  return (
    <div className="flex justify-between items-center text-sm border rounded-lg p-3">
      <div>
        <p className="font-medium">{machine}</p>
        <p className="text-muted-foreground">{date}</p>
      </div>
      <Badge>{type}</Badge>
    </div>
  )
}
