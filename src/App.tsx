import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Sidebar } from './components/layout/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { StudentList } from './pages/StudentList';
import { StudentDetail } from './pages/StudentDetail';
import { ProfileAnalysis } from './pages/ProfileAnalysis';

function App() {
  return (
    <Router>
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1 ml-64">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/students" element={<StudentList />} />
            <Route path="/student/:id" element={<StudentDetail />} />
            <Route path="/profiles" element={<ProfileAnalysis />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
