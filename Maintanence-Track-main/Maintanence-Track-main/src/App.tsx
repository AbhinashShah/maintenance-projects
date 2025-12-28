
import { Routes, Route } from "react-router-dom"
import Login from "./pages/Login"
import AppLayout from "./components/layout/AppLayout"
import Dashboard from "./pages/Dashboard"



export default function App() {
  return (
    <Routes>
      
      <Route path="/" element={<Login />} />

      
      <Route element={<AppLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
      </Route>
    </Routes>
  )
}
