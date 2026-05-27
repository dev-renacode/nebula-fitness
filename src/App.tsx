import './App.css'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import points from './assets/points.png'
import PorqueNebula from './components/PorqueNebula.tsx'
import Opiniones from './components/Opiniones.tsx'

function App() {
  return (
    <main className='h-screen overflow-y-scroll [scroll-snap-type:y_mandatory] scroll-smooth relative'>
      {/* Fixed background decoration — visible across all sections */}
      <div className='fixed inset-0 overflow-hidden pointer-events-none z-0'>
        <img src={points} alt="" className='absolute top-0 w-145'/>
        <img src={points} alt="" className='absolute top-0 left-full origin-top-left rotate-90 w-145' />
      </div>
      <Navbar/>
      <Hero />
      <PorqueNebula />
      <Opiniones />
    </main>
  )
}

export default App
