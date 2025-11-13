import React from 'react'
import { BrowserRouter,Router,Route } from 'react-router-dom'
import Home from './pages/Home'
import AddTodo from './pages/AddToDo'
import ShowAllTodo from './pages/ShowAllToDo'
import UpdateTodo from './pages/UpdateToDo'
export default function App() {
  return (
    <>
    <BrowserRouter>
    <Router>
      <Route path='/home' element={<Home/>}/>
      <Route path='/addtodo' element={<AddTodo/>}/>
      <Route path='/showalltodo' element={<ShowAllTodo/>}/>
      <Route path='/updatetodo' element={<UpdateTodo/>}/>
    </Router>
    </BrowserRouter>

    </>
  )
}
