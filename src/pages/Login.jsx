// src/pages/Login.jsx
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { loginAdmin } from '../services/api';

export default function Login() {
  const [nickname, setNickname] = useState('');
  const [userClass, setUserClass] = useState('');
  const [adminPw, setAdminPw] = useState('');
  const [showAdmin, setShowAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  // จัดการการล็อกอินของนักเรียน
  const handleStudentLogin = (e) => {
    e.preventDefault();
    if (nickname && userClass) {
      login(nickname, userClass, 'student');
      navigate('/missions');
    }
  };

  // จัดการการล็อกอินของ Admin (ยิง API ไปเช็คที่ GAS)
  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const isValid = await loginAdmin(adminPw);
    setIsLoading(false);
    
    if (isValid) {
      login('Admin', '', 'admin');
      navigate('/dashboard');
    } else {
      alert('รหัสผ่านไม่ถูกต้อง ลองอีกครั้งครับ');
    }
  };

  return (
    <div className="min-h-screen bg-transparent flex items-center justify-center p-4">
      <div className="card-neo w-full max-w-md bg-white">
        <h1 className="text-4xl font-black mb-6 text-center drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
          FlowchartEdu
        </h1>
        
        {!showAdmin ? (
          <form onSubmit={handleStudentLogin} className="space-y-4">
            <div>
              <label className="font-bold block mb-1">ชื่อเล่น (Nickname)</label>
              <input 
                type="text" required value={nickname} onChange={(e) => setNickname(e.target.value)}
                className="input-neo focus:bg-neo-purple focus:text-white" 
                placeholder="พิมพ์ชื่อเล่น..."
              />
            </div>
            <div>
              <label className="font-bold block mb-1">ชั้นเรียน (Class)</label>
              <input 
                type="text" required value={userClass} onChange={(e) => setUserClass(e.target.value)}
                className="input-neo focus:bg-neo-purple focus:text-white" 
                placeholder="เช่น ม.1/1"
              />
            </div>
            <button type="submit" className="btn-neo w-full bg-neo-green text-black text-xl py-3 mt-2 font-black">
              เข้าสู่ระบบ / Play 🚀
            </button>
            <p className="text-center mt-6 cursor-pointer font-bold text-gray-500 hover:text-black hover:underline" onClick={() => setShowAdmin(true)}>
              เข้าสู่ระบบสำหรับผู้สอน (Admin)
            </p>
          </form>
        ) : (
          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="font-bold block mb-1">รหัสผ่าน Admin</label>
              <input 
                type="password" required value={adminPw} onChange={(e) => setAdminPw(e.target.value)}
                className="input-neo focus:bg-gray-200" 
                placeholder="ใส่รหัสผ่าน..."
              />
            </div>
            <button type="submit" disabled={isLoading} className="btn-neo w-full bg-neo-red text-white text-xl py-3 mt-2 font-black disabled:bg-gray-400">
              {isLoading ? 'กำลังตรวจสอบ...' : 'เข้าสู่ Dashboard ⚙️'}
            </button>
            <button type="button" onClick={() => setShowAdmin(false)} className="w-full border-4 border-black font-black py-2 mt-4 hover:bg-gray-100 transition-colors">
              กลับไปหน้าผู้เล่น
            </button>
          </form>
        )}
      </div>
    </div>
  );
}