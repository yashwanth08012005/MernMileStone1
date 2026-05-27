import React from 'react'
import Navbar from './components/Navbar'
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Home from './components/Home';
import Send from './components/Send';
import Update from './components/Update';
import Delete from './components/Delete';
import './App.css'

function App() {

  return (
    <div>
      <BrowserRouter>
      < Navbar/>
      <Routes>
        <Route path='/' Component={Home}/>
        <Route path='send' Component={Send} />
        <Route path='update' Component={Update}/>
        <Route path='delete' Component={Delete} />
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App
