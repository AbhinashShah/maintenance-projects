import { useState } from "react"
import { useNavigate } from "react-router-dom"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card"
import { Input } from "../components/ui/input"
import { Wrench } from "lucide-react"
import { Button } from "../components/ui/button"


export default function Login() {
const navigate = useNavigate()
const [email, setEmail] = useState("")
const [password, setPassword] = useState("")
const [error, setError] = useState("")


function handleLogin(e: React.FormEvent) {
e.preventDefault()


// Mock authentication (replace with API later)
if (email === "admin@plant.com" && password === "admin") {
navigate("/dashboard")
} else {
setError("Invalid credentials")
}
}


return (
<div className="min-h-screen grid lg:grid-cols-2">
{/* LEFT: VISUAL SECTION */}
<div className="hidden lg:flex flex-col justify-center items-center bg-gradient-to-br from-slate-900 to-slate-700 text-white p-12">
<Wrench className="h-16 w-16 mb-6" />
<h1 className="text-4xl font-bold mb-4 text-center">
Machine Maintenance Scheduler
</h1>
<p className="text-lg text-slate-300 text-center max-w-md">
Plan preventive maintenance, reduce downtime, and keep your plant running efficiently.
</p>


<img
src="https://images.unsplash.com/photo-1581092160607-ee67dcb51f8f"
alt="Factory"
className="mt-10 rounded-xl shadow-xl w-full max-w-md object-cover"
/>
</div>


{/* RIGHT: LOGIN CARD */}
<div className="flex items-center justify-center bg-muted p-6">
<Card className="w-full max-w-md shadow-xl">
<CardHeader>
<CardTitle className="text-2xl">Sign in</CardTitle>
<CardDescription>
Access the maintenance management system
</CardDescription>
</CardHeader>


<CardContent>
<form onSubmit={handleLogin} className="space-y-4">
{error && (
<p className="text-sm text-red-600">{error}</p>
)}


<Input
type="email"
placeholder="Email"
value={email}
onChange={(e) => setEmail(e.target.value)}
required
/>


<Input
type="password"
placeholder="Password"
value={password}
onChange={(e) => setPassword(e.target.value)}
required
/>


<Button type="submit" className="w-full">
Login
</Button>


<p className="text-xs text-muted-foreground text-center">
Demo credentials: admin@plant.com / admin
</p>
</form>
</CardContent>
</Card>
</div>
</div>
)
}