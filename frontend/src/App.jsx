import React from "react";
import CreatePost from './pages/createPost.jsx'
import {BrowserRouter as Router, Routes, Route}from 'react-router-dom'
import Feed from './pages/feed.jsx'
const App=()=>{
  return (
    <Router>
      <Routes>
        <Route path='/' element={<CreatePost/>} />
        <Route path='/feed' element={<Feed/>} />
      </Routes>
    </Router>
  )
}
export default App