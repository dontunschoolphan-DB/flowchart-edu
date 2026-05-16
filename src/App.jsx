// src/App.jsx
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Navbar from './components/Navbar';
import Missions from './pages/Missions';
import GameLevel from './pages/GameLevel';
import Leaderboard from './pages/Leaderboard';
import Dashboard from './pages/Dashboard';

// Placeholder สำหรับหน้าที่ยังไม่ได้ทำ
const Placeholder = ({ title }) => (
  <div className="card-neo max-w-lg mx-auto mt-10 bg-white text-center">
    <h1 className="text-2xl font-black">{title}</h1>
  </div>
);

function App() {
  return (
    <div className="min-h-screen">
      {/* วาง Navbar ไว้ด้านบนสุด มันจะซ่อนตัวเองอัตโนมัติถ้ายังไม่ล็อกอิน */}
      <Navbar /> 
      
      <Routes>
        {/* ใช้หน้า Login ของจริง */}
        <Route path="/" element={<Login />} />
        <Route path="/missions" element={<Missions />} />
        <Route path="/game/:id" element={<GameLevel />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/dashboard" element={<Dashboard />} />

        {/* ถ้าเจอเส้นทางที่ไม่รู้จัก ให้เด้งกลับไปหน้า Login */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

export default App;