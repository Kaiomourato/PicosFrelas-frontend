import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import NavigationBar from './components/Navbar'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import Gigs from './pages/Gigs'
import GigDetails from './pages/GigDetails'
import JobListings from './pages/JobListings'
import CreateGig from './pages/CreateGig'
import Jobs from './pages/Jobs'
import './App.css'
import CreateJobListing from './pages/CreateJobListing'

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <NavigationBar />
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<Home />} />
            <Route path="/gigs" element={<Gigs />} />
            <Route path="/gigs/:id" element={<GigDetails />} />
            <Route path="/job-listings" element={<JobListings />} />
            <Route path="/create-gig" element={<CreateGig />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/create-job-listing" element={<CreateJobListing />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App