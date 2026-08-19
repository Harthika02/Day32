import { Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Events from './pages/Events'

function App() {

  return (
    <>
    <Navbar/>
    <Routes>
      <Route path='/events' element={<Events/>}/>
    </Routes>
    
    </>
  )
}

export default App
