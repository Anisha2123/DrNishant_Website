import { useState } from 'react'
import Hero from "./components/Hero";
import CouseCard from "./components/CourseCard";
import CusineCard from "./components/CusineCard"
import './App.css'
import AboutUs from './components/AboutUs';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Hero />
      <CouseCard />
      <CusineCard />
      <AboutUs />
    </>
  )
}

export default App
