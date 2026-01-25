import { Form } from './components/form';
import { Routes, Route, Link } from 'react-router-dom';
import { UsersPage } from './pages/UsersPage';

function App() {
  

  return (
    <>
      <nav style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>
        <Link to="/">Register</Link> |{' '}
        <Link to="/users">Users</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Form />} />
        <Route path="/users" element={<UsersPage />} />
      </Routes>
    </>
  )
}

export default App
