import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Hero from './pages/Hero';
import Home from './pages/Home';
import './index.css';
import Layout from './component/layout';


function App() {

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/Hero' element={<Hero />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
