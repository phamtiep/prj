import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HomePage, BookingPage, AdminPage } from './pages';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/booking/:courtId" element={<BookingPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </Router>
  );
}

export default App;
