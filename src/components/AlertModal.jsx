// src/components/AlertModal.jsx
import React from 'react';

export default function AlertModal({ isOpen, message, type, onConfirm }) {
  if (!isOpen) return null;

  // กำหนดสีของการ์ดตามประเภทของ Alert (สำเร็จ = สีเขียว, ผิดพลาด = สีแดง/ส้ม)
  const bgColor = type === 'success' ? 'bg-neo-green' : 'bg-neo-orange';
  const title = type === 'success' ? 'ยอดเยี่ยม! 🎉' : 'ลองใหม่อีกนิด! 🚧';

  return (
    // พื้นหลังสีดำโปร่งแสง เพื่อให้ Modal ดูโดดเด่นขึ้นมา
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      
      {/* ตัวกล่อง Alert สไตล์ Neubrutalism */}
      <div className={`card-neo ${bgColor} max-w-sm w-full transform scale-105 animate-bounce-short`}>
        
        {/* กล่องข้อความสีขาวด้านใน */}
        <div className="bg-white border-[4px] border-black p-6 text-center">
          <h2 className="text-3xl font-black mb-4">{title}</h2>
          <p className="text-xl font-bold mb-6 leading-relaxed">
            {message}
          </p>
          
          {/* ปุ่มตกลง */}
          <button 
            onClick={onConfirm}
            className="btn-neo w-full bg-white hover:bg-gray-100 text-xl"
          >
            ตกลง (OK)
          </button>
        </div>

      </div>
    </div>
  );
}