

import { Outlet } from "react-router-dom"
import Topbar from "./Topbar"


function Sidebar() {
return (
<aside className="w-56 border-r bg-background hidden md:block">
<div className="p-4 font-semibold">Menu</div>
</aside>
)
}
export default function AppLayout() {
return (
<div className="flex min-h-screen bg-muted/40">
<Sidebar />
<div className="flex flex-1 flex-col">
<Topbar />
<main className="p-4 md:p-6">
<Outlet />
</main>
</div>
</div>
)
}