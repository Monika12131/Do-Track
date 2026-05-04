import { useState, useEffect } from "react";
import Listitem from "./Listitem";

const Task = () => {
  let [name, setName] = useState(() => {
    let saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  let [inputValue, setInputValue] = useState("");
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(name));
  }, [name]);
  let task = (event) => {
    event.preventDefault(); //whenever we submit the form ..page reload nahi hoga

    let todo = event.target.toname.value.trim(); //adding new value

    if (!todo) {
      return;
    }

    if (!name.includes(todo)) {
      let finaltodo = [...name, todo]; //name=jo phele se hai , todo =jo new value hai
      setName(finaltodo);
      setInputValue("");
    } else {
      alert("Already Exisist");
    }
  };

  return (
    <section id="todo-board" className="relative flex min-h-screen items-center justify-center px-5 py-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(138,43,226,0.22),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(106,13,173,0.2),transparent_32%)]" />
      <div className="pointer-events-none absolute left-1/2 top-16  w-56 -translate-x-1/2 rounded-full bg-[#6A0DAD]/20 blur-[110px]" />

      <div className="relative w-full max-w-2xl rounded-[28px] border border-white/10 bg-white/[0.045] p-6 shadow-[0_24px_90px_rgba(0,0,0,0.75)] backdrop-blur-2xl sm:p-8">
        <div className="mb-8 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.35em] text-[#6674F6]">
            Focus Suite
          </p>
          <h1 className="text-4xl font-semibold tracking-normal text-white sm:text-5xl">
            Focus Flow
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-400">
            A calm command center for today&apos;s priorities.
          </p>
        </div>

        <form className="flex flex-col gap-3 sm:flex-row sm:items-center" onSubmit={task}>
          <input
            type="text"
            name="toname"
            value={inputValue}
            placeholder="Enter your task"
            autoComplete="off"
            className="flex-1 min-w-0   rounded-2xl border border-[#8A2BE2]/25 bg-[#111014]/85 px-4 text-base text-slate-100 outline-none transition duration-300 placeholder:text-slate-500 focus:border-[#8A2BE2]/80 focus:shadow-[0_0_0_4px_rgba(138,43,226,0.12),0_0_28px_rgba(138,43,226,0.22)] sm:h-14 ,px-6 "
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button className=" flex-shrink-0 h-14 rounded-2xl bg-gradient-to-r bg-[#6674F6] to-[#8A2BE2] px-8 text-base font-semibold text-white shadow-[0_14px_35px_rgba(106,13,173,0.35)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_46px_rgba(138,43,226,0.42)] active:translate-y-0">
            Save
          </button>
        </form>

        <div className="mt-7 space-y-3">
          {name.map((value, index) => (
            <Listitem
              value={value}
              key={index}
              indexno={index}
              initalvvalue={name}
              updatevalue={setName}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Task;
