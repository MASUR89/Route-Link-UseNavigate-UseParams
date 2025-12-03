import './App.css'
import { Routes, Route, Link } from 'react-router-dom'
import Buttons from './Components/Buttons'
import Gallery from './Components/Gallery'
import SingleImage from './Components/SingleImage'

const App = () => {
  return (
    <>
      <div className="w-{300px} flex justify-between "> 
        <Link to="/buttons">Buttons</Link>
        <Link to="/gallery">Gallery</Link>
      </div>

      <Routes>
        <Route path="/buttons" element={<Buttons />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/image/:id" element={<SingleImage />} />
      </Routes>
    </>
  )
}

export default App

