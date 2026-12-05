import { MdDragIndicator, MdClose } from "react-icons/md";
import { PointerEvent } from "react";

const drag = (e: PointerEvent<HTMLDivElement>) => {
    console.log(e.clientX, e.clientY);
    return e.clientX
    
}

export default function WidgetBox() {
  return (
    <div className="rounded-card border text-ui border-accent/25 h-40 ">
      <div
      onMouseDown={drag}
      className="flex items-center border-b cursor-grab border-accent/15 p-1 px-2 ">
        <button className="">
          <MdDragIndicator size={12} />
        </button>
        <span className="flex-1 mx-2">Title</span>
        <button className="">
          <MdClose size={10} />
        </button>
      </div>

      <div className="p-3">Hello This is the maion content area</div>
    </div>
  );
}
