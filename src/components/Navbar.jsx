// src/components/Navbar.jsx
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // ถ้ายังไม่ได้ล็อกอิน จะไม่แสดง Navbar
  if (!user) return null; 

  return (
    <nav className="bg-white border-b-4 border-black p-4 flex flex-wrap justify-between items-center shadow-neo mb-6 gap-4">
      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-black tracking-wider drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
          FlowchartEdu
        </h1>
        {user.role === 'student' && (
          <Link to="/missions" className="font-bold bg-white px-3 py-1 border-2 border-black hover:bg-neo-orange transition-colors">
            ภารกิจ
          </Link>
        )}
      </div>
      
      <div className="flex items-center gap-3">
        <span className="font-bold bg-white px-3 py-1 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          👤 {user.nickname} {user.class && `(${user.class})`}
        </span>
        
        {user.role === 'admin' ? (
          <Link to="/dashboard" className="btn-neo bg-neo-orange text-sm px-4 py-1">Dashboard</Link>
        ) : (
          <Link to="/leaderboard" className="btn-neo bg-neo-orange text-sm px-4 py-1">🏆 จัดอันดับ</Link>
        )}

        <button onClick={handleLogout} className="btn-neo bg-neo-red text-white text-sm px-4 py-1">
          ออกระบบ
        </button>
      </div>
    </nav>
  );
}