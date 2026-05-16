// src/pages/GameLevel.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { saveScore } from '../services/api';
import Navbar from '../components/Navbar';
import { SortableItem } from '../components/SortableItem';
import AlertModal from '../components/AlertModal';

// นำเข้าเครื่องมือจาก dnd-kit
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';

// ข้อมูลจำลองโจทย์ (ด่านละ 5 ข้อ) - สามารถเพิ่ม/แก้ไขได้
const MOCK_QUESTIONS = {
  1: [ // ด่าน 1: Sequence (ลำดับขั้น)
    { id: '1-1', title: "การต้มมาม่า", correct: ["ต้มน้ำให้เดือด", "ใส่เส้นและเครื่องปรุง", "รอ 3 นาที", "ตักใส่ชามรับประทาน"] },
    { id: '1-2', title: "การปลูกต้นไม้", correct: ["ขุดหลุม", "ใส่เมล็ดลงไป", "กลบดิน", "รดน้ำ"] },
    { id: '1-3', title: "การส่งอีเมล", correct: ["เปิดแอปอีเมล", "พิมพ์ที่อยู่อีเมลผู้รับ", "พิมพ์ข้อความ", "กดปุ่มส่ง"] },
    { id: '1-4', title: "การตื่นไปโรงเรียน", correct: ["ตื่นนอน", "อาบน้ำแปรงฟัน", "แต่งชุดนักเรียน", "เดินทางไปโรงเรียน"] },
    { id: '1-5', title: "การซักผ้าด้วยมือ", correct: ["แยกผ้าขาวผ้าสี", "แช่ผ้าในน้ำผงซักฟอก", "ขยี้ผ้าให้สะอาด", "ล้างน้ำเปล่าและตาก"] }
  ],
  2: [ // ด่าน 2: Decision (การตัดสินใจ) - อันนี้สมมติให้เรียง Flow เป็นประโยค
    { id: '2-1', title: "ตรวจฝนตกก่อนออกจากบ้าน", correct: ["มองออกไปนอกหน้าต่าง", "ฝนตกใช่หรือไม่?", "ถ้าใช่: กางร่ม", "ถ้าไม่ใช่: เดินออกไปเลย"] },
    { id: '2-2', title: "การซื้อของ", correct: ["หยิบของใส่ตะกร้า", "เงินพอหรือไม่?", "ถ้าพอ: จ่ายเงิน", "ถ้าไม่พอ: คืนสินค้า"] },
    { id: '2-3', title: "ตรวจสอบสอบผ่าน", correct: ["ดูคะแนนสอบ", "คะแนนเกิน 50 ใช่ไหม?", "ถ้าใช่: สอบผ่าน", "ถ้าไม่ใช่: สอบตก"] },
    { id: '2-4', title: "การข้ามถนน", correct: ["รอไฟข้าม", "ไฟเขียวคนข้ามสว่างไหม?", "ถ้าใช่: เดินข้าม", "ถ้าไม่ใช่: รอต่อไป"] },
    { id: '2-5', title: "การรหัสผ่าน", correct: ["กรอกรหัสผ่าน", "รหัสถูกต้องไหม?", "ถ้าใช่: เข้าสู่ระบบ", "ถ้าไม่ใช่: แจ้งเตือนรหัสผิด"] }
  ],
  3: [ // ด่าน 3: Loop (การวนซ้ำ)
    { id: '3-1', title: "การเติมน้ำให้เต็มโอ่ง", correct: ["ตักน้ำใส่ถัง", "เทลงโอ่ง", "โอ่งเต็มแล้วใช่ไหม?", "ยังไม่เต็ม: กลับไปตักใหม่"] },
    { id: '3-2', title: "การวิ่งรอบสนาม", correct: ["เริ่มวิ่ง", "วิ่งครบ 3 รอบหรือยัง?", "ยังไม่ครบ: วิ่งต่อไป", "ครบแล้ว: หยุดพัก"] },
    { id: '3-3', title: "การหาข้อมูลในหนังสือ", correct: ["เปิดหน้าถัดไป", "เจอข้อมูลที่ต้องการไหม?", "ยังไม่เจอ: เปิดหน้าต่อไป", "เจอแล้ว: หยุดอ่าน"] },
    { id: '3-4', title: "การท่องสูตรคูณแม่ 2", correct: ["เริ่มจาก 2x1", "คูณถึง 2x12 หรือยัง?", "ยัง: ท่องบรรทัดถัดไป", "ถึงแล้ว: จบการท่อง"] },
    { id: '3-5', title: "การปั่นจักรยาน", correct: ["ถีบลูกบันได", "ถึงจุดหมายหรือยัง?", "ยังไม่ถึง: ถีบต่อไป", "ถึงแล้ว: บีบเบรก"] }
  ]
};

export default function GameLevel() {
  const { id } = useParams(); // id ของด่าน (1, 2 หรือ 3)
  const { user } = useAuth();
  const navigate = useNavigate();

  const [question, setQuestion] = useState(null);
  // items เป็น Array ของ Object { id: string, text: string } เพื่อให้ dnd-kit ทำงานได้
  const [items, setItems] = useState([]); 
  const [score, setScore] = useState(100);
  const [isFinished, setIsFinished] = useState(false);

// ---> เพิ่ม State สำหรับ Alert Modal
  const [alertConfig, setAlertConfig] = useState({ isOpen: false, message: '', type: 'success', onConfirm: () => {} });

  // ตั้งค่าเซนเซอร์สำหรับการลาก
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  // เมื่อเข้ามาในด่าน หรือกดเริ่มใหม่ ให้สุ่มโจทย์
  useEffect(() => {
    loadNewQuestion();
  }, [id]);

  const loadNewQuestion = () => {
    const qList = MOCK_QUESTIONS[id];
    if (!qList) {
      navigate('/missions');
      return;
    }
    // สุ่ม 1 ข้อจาก 5 ข้อ
    const randomQ = qList[Math.floor(Math.random() * qList.length)];
    setQuestion(randomQ);

    // สร้าง Array ใหม่ที่แปลงเป็น Object ก่อน เพื่อนำไปสลับตำแหน่ง
    const mappedItems = randomQ.correct.map((text, idx) => ({ id: `item-${idx}`, text }));
    // สลับตำแหน่ง (Shuffle)
    const shuffled = mappedItems.sort(() => Math.random() - 0.5);
    setItems(shuffled);
    
    setScore(100);
    setIsFinished(false);
  };

  // ฟังก์ชันจัดการเมื่อลากเสร็จ
  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      setItems((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        return arrayMove(items, oldIndex, newIndex); // สลับ Array
      });
    }
  };

  

const checkAnswer = async () => {
    let mistakes = 0;
    items.forEach((item, index) => {
      if (item.text !== question.correct[index]) {
        mistakes += 1;
      }
    });

    const finalScore = Math.max(0, 100 - (mistakes * 20));

    if (mistakes === 0) {
      setScore(finalScore);
      setIsFinished(true);
      if (user?.role === 'student') {
        await saveScore(user, `ด่าน ${id}: ${question.title}`, finalScore);
      }
      
      // เรียกใช้ Custom Alert แบบ Success
      setAlertConfig({
        isOpen: true,
        message: `คุณได้ ${finalScore} คะแนน`,
        type: 'success',
        onConfirm: () => {
          setAlertConfig({ ...alertConfig, isOpen: false });
          navigate('/missions'); // กดตกลงแล้วเด้งกลับหน้าแผนที่ด่าน
        }
      });

    } else {
      setScore(finalScore);
      
      // เรียกใช้ Custom Alert แบบ Error
      setAlertConfig({
        isOpen: true,
        message: `มีจุดที่เรียงผิดอยู่ ${mistakes} ตำแหน่ง (คะแนนเหลือ ${finalScore}) ลองสลับที่ดูใหม่นะ!`,
        type: 'error',
        onConfirm: () => {
          setAlertConfig({ ...alertConfig, isOpen: false }); // กดตกลงแล้วแค่ปิดป๊อปอัปให้เล่นต่อ
        }
      });
    }
  };

  if (!question) return <div>Loading...</div>;

  // กำหนดสีธีมตามด่าน
  const themeColor = id === '1' ? 'neo-green' : id === '2' ? 'neo-purple' : 'neo-orange';

  return (
    <div className="min-h-screen bg-transparent">
      {/* Navbar ไม่ต้องใช้สีพื้นหลังเพราะเรามีลายจุดอยู่แล้ว */}
      
      <div className="container mx-auto p-4 md:p-8 max-w-2xl mt-4">
        {/* กล่องแสดงโจทย์ */}
        <div className={`card-neo bg-${themeColor} mb-8`}>
          <div className="bg-white border-[4px] border-black p-4 inline-block mb-4">
            <h2 className="text-2xl font-black">ด่านที่ {id}: {question.title}</h2>
          </div>
          <p className="font-bold text-lg bg-white/80 p-3 border-[4px] border-black">
            ลากและวางการ์ดด้านล่าง เพื่อเรียงลำดับ Flowchart ให้ถูกต้อง!
          </p>
        </div>

        {/* พื้นที่ลากวาง (Drag & Drop) */}
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <div className="bg-gray-100 border-[4px] border-black p-6 shadow-neo mb-8">
            <SortableContext items={items} strategy={verticalListSortingStrategy}>
              {items.map((item, index) => (
                <SortableItem key={item.id} id={item.id} text={item.text} index={index} />
              ))}
            </SortableContext>
          </div>
        </DndContext>

        {/* ปุ่มควบคุม */}
        <div className="flex gap-4">
          <button 
            onClick={checkAnswer} 
            disabled={isFinished}
            className="btn-neo flex-1 bg-neo-green text-xl disabled:bg-gray-400"
          >
            ส่งคำตอบ ✔️
          </button>
          <button 
            onClick={loadNewQuestion} 
            className="btn-neo bg-neo-red text-white text-xl"
          >
            สุ่มข้อใหม่ 🔄
          </button>
        </div>
      </div>

      {/* เรียกใช้งาน Custom Alert Modal */}
      <AlertModal 
        isOpen={alertConfig.isOpen} 
        message={alertConfig.message} 
        type={alertConfig.type} 
        onConfirm={alertConfig.onConfirm} 
      />

    </div>
  );
}