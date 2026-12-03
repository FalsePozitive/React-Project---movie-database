import Home from './pages/Home'
import Favorites from './pages/Favorites'
import {Routes, Route} from "react-router-dom"
import NavBar from './components/NavBar'
import { MovieProvider } from './context/MovieContext'

import "./css/App.css"
function App() {
  
  return (   
    <MovieProvider>
   <main className='main-content'>    
    <NavBar />
    <Routes>
      <Route path="/" element={<Home />}/>
      <Route path="/favorites" element={<Favorites />}/>
    </Routes>
   </main>
   </MovieProvider>
  )
}


export default App
