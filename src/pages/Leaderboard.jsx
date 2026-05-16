import { useState, useEffect } from 'react';
import { fetchLeaderboard } from '../services/api';

export default function Leaderboard() {
  const [scores, setScores] = useState([]);
  const [filterGame, setFilterGame] = useState('All');
  const [filterClass, setFilterClass] = useState('All');

  useEffect(() => {
    const loadData = async () => {
      const data = await fetchLeaderboard();
      setScores(data);
    };
    loadData();
  }, []);

  // กรองข้อมูลตามที่เลือกใน Dropdown
  const filteredScores = scores.filter(s => 
    (filterGame === 'All' || s.game_name.includes(filterGame)) &&
    (filterClass === 'All' || s.class === filterClass)
  );

  return (
    <div className="container mx-auto p-4 md:p-8 max-w-5xl">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h2 className="text-4xl font-black bg-neo-purple text-white px-6 py-2 border-[4px] border-black shadow-neo">🏆 Leaderboard</h2>
        
        {/* Dropdown Filters */}
        <div className="flex gap-4">
          <select onChange={(e) => setFilterGame(e.target.value)} className="border-[4px] border-black p-2 font-bold shadow-neo">
            <option value="All">ทุกด่าน</option>
            <option value="ด่าน 1">ด่าน 1 (Sequence)</option>
            <option value="ด่าน 2">ด่าน 2 (Decision)</option>
            <option value="ด่าน 3">ด่าน 3 (Loop)</option>
          </select>
          <select onChange={(e) => setFilterClass(e.target.value)} className="border-[4px] border-black p-2 font-bold shadow-neo">
            <option value="All">ทุกห้อง</option>
            {[...new Set(scores.map(s => s.class))].map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="card-neo overflow-x-auto p-0">
        <table className="w-full text-left font-bold">
          <thead className="bg-neo-green border-b-[4px] border-black">
            <tr>
              <th className="p-4 border-r-[4px] border-black">อันดับ</th>
              <th className="p-4 border-r-[4px] border-black">ชื่อ</th>
              <th className="p-4 border-r-[4px] border-black">ห้อง</th>
              <th className="p-4 border-r-[4px] border-black">ด่าน</th>
              <th className="p-4">คะแนน</th>
            </tr>
          </thead>
          <tbody>
            {filteredScores.map((s, idx) => (
              <tr key={s.id} className="border-b-[4px] border-black last:border-b-0 hover:bg-gray-100">
                <td className="p-4 border-r-[4px] border-black">{idx + 1}</td>
                <td className="p-4 border-r-[4px] border-black">{s.nickname}</td>
                <td className="p-4 border-r-[4px] border-black">{s.class}</td>
                <td className="p-4 border-r-[4px] border-black text-sm">{s.game_name}</td>
                <td className="p-4 text-2xl text-neo-red">{s.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}