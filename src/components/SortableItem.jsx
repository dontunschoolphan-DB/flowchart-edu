// src/components/SortableItem.jsx
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

export function SortableItem(props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: props.id });

  // จัดการการแสดงผลขณะลาก (Animation และตำแหน่ง)
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    // ถ้ากำลังลากอยู่ ให้ลอยขึ้นมาและเปลี่ยนสีนิดหน่อย
    zIndex: isDragging ? 10 : 1,
    scale: isDragging ? '1.02' : '1',
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`card-neo bg-white font-bold text-lg flex items-center justify-between cursor-grab active:cursor-grabbing mb-4 ${isDragging ? 'shadow-[8px_8px_0px_0px_black]' : ''}`}
    >
      <div className="flex items-center gap-4">
        {/* หมายเลขบอกลำดับ (ไม่เปลี่ยนไปตามการลาก) */}
        <span className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-black text-sm">
          {props.index + 1}
        </span>
        {/* ข้อความ Flowchart */}
        <span className="text-black">{props.text}</span>
      </div>
      {/* ไอคอนแสดงให้รู้ว่าลากได้ */}
      <span className="text-gray-400">☰</span>
    </div>
  );
}