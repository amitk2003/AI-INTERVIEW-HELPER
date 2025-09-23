import { BrowserRouter, Routes, Route } from 'react-router';
import RoleCreate from './pages/RoleCreate';
import Interview from './pages/Interview';
import RecruiterList from './pages/RecruiterList';
import CandidateReport from './pages/CandidateReport';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RoleCreate />} />
        <Route path="/interview/:id" element={<Interview />} />
        <Route path="/recruiter-list" element={<RecruiterList />} />
        <Route path="/candidate-report/:id" element={<CandidateReport />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;