import { Link, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import ListPage from './pages/ListPage'
import Login from './pages/Login'

function App() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link> | <Link to="/list">List</Link> |{' '}
        <Link to="/login">Login</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/list" element={<ListPage />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  )
}

export default App