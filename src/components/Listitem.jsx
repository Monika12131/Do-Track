import { useState } from "react";
import { RiDeleteBinLine } from "react-icons/ri";

const Listitem = ({ value, indexno, initalvvalue, updatevalue }) => {
  let [status, setStatus] = useState(false);

  let deleterow = () => {
    let finaldata = initalvvalue.filter((v, i) => i !== indexno);
    updatevalue(finaldata);
  };
  let checkstatus = () => {
    setStatus(!status);
  };
  return (
    <div
      className={`task-card group relative flex w-full items-center gap-4 overflow-hidden rounded-2xl border p-4 transition duration-300 ${
        status
          ? "border-white/5 bg-white/[0.035]"
          : "border-white/10 bg-[#131116]/80 shadow-[0_14px_34px_rgba(0,0,0,0.36)] hover:border-[#8A2BE2]/35 hover:shadow-[0_18px_46px_rgba(106,13,173,0.22)]"
      }`}
    >
      <input
        type="checkbox"
        className="h-5 w-5 flex-shrink-0 cursor-pointer appearance-none rounded-md border border-[#8A2BE2]/45 bg-[#0D0D0D] transition duration-300 checked:border-[#8A2BE2] checked:bg-[#8A2BE2] focus:outline-none focus:ring-4 focus:ring-[#8A2BE2]/15"
        onChange={checkstatus}
      />

      <span
        className={`min-w-0 flex-1 break-words text-base leading-6 transition duration-300 ${
          status
            ? "text-slate-500 line-through decoration-[#B889FF]/60 decoration-2"
            : "text-slate-100"
        }`}
      >
        {value}
      </span>

      <button
        className="flex h-10 w-10 flex-shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/5 text-[#ff4d8d]/80 transition duration-300 hover:border-[#ff4d8d]/25 hover:bg-[#ff4d8d]/10 hover:text-[#ff4d8d] hover:shadow-[0_0_22px_rgba(255,77,141,0.2)]"
        onClick={deleterow}
        aria-label="Delete task"
      >
        <RiDeleteBinLine className="h-5 w-5" />
      </button>
    </div>
  );
};

export default Listitem;
