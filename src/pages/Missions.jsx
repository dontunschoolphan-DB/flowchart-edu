// src/pages/Missions.jsx
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useEffect } from 'react';

export default function Missions() {
  const navigate = useNavigate();
  const { user } = useAuth();

  // ป้องกันคนที่ไม่ล็อกอินแอบเข้าหน้านี้
  useEffect(() => {
    if (!user || user.role !== 'student') {
      navigate('/');
    }
  }, [user, navigate]);

  // ข้อมูลจำลองของด่านทั้ง 3 ด่าน
 const levels = [
    { 
      id: 1, 
      title: 'สะพานมังกร', 
      type: '(Sequence)',
      desc: 'เรียนรู้การทำงานแบบเรียงลำดับขั้นตอนทีละสเตป', 
      color: 'bg-neo-green', // เปลี่ยนสี
      icon: '🐉'
    },
    { 
      id: 2, 
      title: 'ทางแยกในป่า', 
      type: '(Decision)',
      desc: 'เรียนรู้การตัดสินใจ เมื่อมีเงื่อนไขเข้ามาเกี่ยวข้อง', 
      color: 'bg-neo-purple', // เปลี่ยนสี
      icon: '🌲'
    },
    { 
      id: 3, 
      title: 'หอคอยเก็บเลเวล', 
      type: '(Loop)',
      desc: 'เรียนรู้การทำงานแบบวนซ้ำ จนกว่าจะบรรลุเป้าหมาย', 
      color: 'bg-neo-orange', // เปลี่ยนสี
      icon: '🏰'
    },
  ];

  if (!user) return null;

  return (
    <div className="container mx-auto p-4 md:p-8 bg-transparent">
      {/* หัวข้อหน้า */}
      <div className="flex justify-center mb-10">
        <h2 className="text-3xl md:text-5xl font-black bg-neo-orange inline-block px-8 py-3 border-[4px] border-black shadow-neo transform -rotate-2">
          🗺️ เลือกภารกิจ
        </h2>
      </div>
      
      {/* ตารางการ์ดด่าน */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {levels.map((lvl) => (
          <div 
            key={lvl.id} 
            // การ์ดพื้นฐานเป็นสีขาว (card-neo) แล้วให้ส่วนหัว/เนื้อหามีสีตกแต่งแทน
            className={`card-neo flex flex-col items-center bg-white hover:-translate-y-2 hover:shadow-[8px_8px_0px_0px_black] transition-transform duration-200 cursor-pointer group`}
            onClick={() => navigate(`/game/${lvl.id}`)}
          >
            {/* วงกลมไอคอนมีสีตามด่าน */}
            <div className={`relative w-32 h-32 ${lvl.color} border-[4px] border-black shadow-neo rounded-full mb-6 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform`}>
              {lvl.icon}
              <div className="absolute -top-2 -right-2 bg-white border-[4px] border-black w-10 h-10 rounded-full flex items-center justify-center font-black text-xl z-10">
                {lvl.id}
              </div>
            </div>
            
            {/* รายละเอียดด่าน */}
            <h3 className="text-2xl font-black mb-1 text-center bg-transparent">
              {lvl.title}
            </h3>
            <span className={`font-bold text-sm text-black px-2 py-1 mb-4 border-2 border-black ${lvl.color}`}>
              {lvl.type}
            </span>
            <p className="font-bold text-center mb-8 bg-gray-50 p-3 border-2 border-black min-h-[80px]">
              {lvl.desc}
            </p>
            
            {/* ปุ่มเข้าเล่น */}
            <button className={`btn-neo mt-auto text-xl w-full ${lvl.color}`}>
              Play 🚀
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}