import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { AlertTriangle, CheckCircle, Wrench, Clock } from "lucide-react"


export default function Dashboard() {
return (
<div className="space-y-6">
{/* PAGE TITLE */}
<div>
<h1 className="text-3xl font-semibold">Dashboard</h1>
<p className="text-muted-foreground">
Overview of machine health and maintenance status
</p>
</div>


{/* KPI CARDS */}
<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
<StatCard
title="Total Machines"
value="42"
icon={<Wrench className="h-6 w-6" />}
/>
<StatCard
title="Operational"
value="36"
icon={<CheckCircle className="h-6 w-6 text-green-600" />}
/>
<StatCard
title="Under Maintenance"
value="4"
icon={<Clock className="h-6 w-6 text-yellow-600" />}
/>
<StatCard
title="Overdue"
value="2"
danger
icon={<AlertTriangle className="h-6 w-6 text-red-600" />}
/>
</div>


{/* ALERTS SECTION */}
<Card>
<CardHeader>
<CardTitle>Alerts</CardTitle>
</CardHeader>
<CardContent className="space-y-2">
<p className="text-sm text-red-600">
⚠ CNC-03 maintenance overdue by 3 days
</p>
<p className="text-sm text-yellow-600">
⏳ Lathe-02 scheduled for maintenance tomorrow
</p>
</CardContent>
</Card>

<Card>
    <CardHeader>
<CardTitle>Upcoming Maintenance</CardTitle>
</CardHeader>
<CardContent className="space-y-2">
<MaintenanceRow machine="Lathe-02" date="Tomorrow" />
<MaintenanceRow machine="CNC-05" date="In 3 days" />
<MaintenanceRow machine="Press-01" date="Next week" />
</CardContent>
</Card>
</div>
)
}




function StatCard({
title,
value,
icon,
danger,
}: {
title: string
value: string
icon: React.ReactNode
danger?: boolean
}) {
return (
<Card className={danger ? "border-red-500" : ""}>
<CardContent className="flex items-center justify-between p-6">
<div>
<p className="text-sm text-muted-foreground">{title}</p>
<p className="text-3xl font-bold">{value}</p>
</div>
{icon}
</CardContent>
</Card>
)
}


function MaintenanceRow({ machine, date }: { machine: string; date: string }) {
return (
<div className="flex justify-between text-sm">
<span>{machine}</span>
<span className="text-muted-foreground">{date}</span>
</div>
)
}