import { Link, Route, Routes, useNavigate } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import ClassFormPage from './pages/ClassFormPage'
import Home from './pages/Home'
import ListPage from './pages/ListPage'
import Login from './pages/Login'
import { useAuthStore } from './store/authStore'

function App() {
  const token = useAuthStore((state) => state.token)
  const logout = useAuthStore((state) => state.logout)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <>
      <nav>
        <Link to="/">Home</Link> | <Link to="/list">List</Link> |{' '}
        {token ? (
          <button onClick={handleLogout}>Logout</button>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/list" element={<ListPage />} />
        <Route path="/login" element={<Login />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/add" element={<ClassFormPage />} />
          <Route path="/edit/:id" element={<ClassFormPage />} />
        </Route>
      </Routes>
    </>
  )
}

export default App