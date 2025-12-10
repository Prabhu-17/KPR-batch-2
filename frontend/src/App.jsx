import { Route, Routes } from "react-router-dom"
import User from "./components/User"
import Form from "./hooks/Form"
import State from "./hooks/State"
import Home from "./pages/Home"
import About from "./pages/About"
import Services from "./pages/Services"
import Contact from "./pages/Contact"
import Navbar from "./components/Navbar"
import ProductDetails from "./pages/ProductDetails"
import { createContext, useState } from "react"

export const userContext=createContext()

const App = () => {

  const [name,setName]=useState("context name")
  return (
    <>
    <Navbar/>
      <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/services" element={<Services/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/products/:id" element={<ProductDetails/>}/>
      </Routes>
      <userContext.Provider value={name}>
        <Contact/>
      </userContext.Provider>


      {/* <Form/> */}
      {/* <State/>
      <User name="first" age={22} skills={["Html","Css","MERN","Java"]}/>   */}
    </>
  )
}
export default App