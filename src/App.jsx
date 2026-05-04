

import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainPage from './components/MainPage'
import Task from './components/Task'



function App() {
  return (
    <BrowserRouter>
    <main className="min-h-screen overflow-hidden bg-[#0D0D0D] text-slate-100">
      
      
      <Routes>
      <Route path='/task' element={<Task/>}/>
      <Route path='/' element={<MainPage/>}/>
      </Routes>
      
    </main>
    </BrowserRouter>
  )
}

export default App
