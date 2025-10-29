import { lazy } from "react"
import { Route,  Routes } from "react-router-dom"
import Header from "./components/Header"

function App() {
    
const Home =lazy(()=>import("./pages/home/Home"))
const Login =lazy(()=>import("./pages/login"))
  return (
    <>
    <Header/>
<Routes>
  <Route path="/" element={<Home/>}/>
  <Route path="/login" element={<Login/>}/>
  
</Routes>
    </>
  )
}

export default App
