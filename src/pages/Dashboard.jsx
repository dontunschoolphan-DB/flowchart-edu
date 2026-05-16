import { useState, useEffect } from 'react';
import { fetchLeaderboard, deleteScore } from '../services/api';

export default function Dashboard() {
  const [scores, setScores] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await fetchLeaderboard();
    setScores(data);
  };

  const handleDelete = async (id) => {
    if (window.confirm('คุณต้องการลบข้อมูลนี้ใช่หรือไม่?')) {
      await deleteScore(id);
      loadData(); // รีโหลดข้อมูลใหม่หลังลบ
    }
  };

  const avgScore = scores.length > 0 ? (scores.reduce((a, b) => a + b.score, 0) / scores.length).toFixed(1) : 0;

  return (
    <div className="container mx-auto p-4 md:p-8">
      <h2 className="text-4xl font-black bg-neo-orange text-white px-6 py-2 border-[4px] border-black shadow-neo inline-block mb-8">⚙️ Admin Dashboard</h2>
      
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="card-neo bg-neo-green text-center">
          <p className="text-xl font-bold">จำนวนผู้เล่นทั้งหมด</p>
          <p className="text-6xl font-black">{scores.length}</p>
        </div>
        <div className="card-neo bg-neo-purple text-center">
          <p className="text-xl font-bold">คะแนนเฉลี่ย</p>
          <p className="text-6xl font-black">{avgScore}</p>
        </div>
      </div>

      <div className="card-neo overflow-x-auto">
        <table className="w-full text-left font-bold border-collapse">
          <thead>
            <tr className="border-b-[4px] border-black">
              <th className="p-4">นักเรียน</th>
              <th className="p-4">ห้อง</th>
              <th className="p-4">ด่าน</th>
              <th className="p-4">คะแนน</th>
              <th className="p-4">จัดการ</th>
            </tr>
          </thead>
          <tbody>
            {scores.map(s => (
              <tr key={s.id} className="border-b-2 border-gray-200 hover:bg-gray-50">
                <td className="p-4">{s.nickname}</td>
                <td className="p-4">{s.class}</td>
                <td className="p-4 text-sm">{s.game_name}</td>
                <td className="p-4">{s.score}</td>
                <td className="p-4">
                  <button onClick={() => handleDelete(s.id)} className="bg-neo-red text-white p-2 border-2 border-black shadow-[2px_2px_0px_0px_black] hover:translate-y-1 transition-all">ลบ</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}