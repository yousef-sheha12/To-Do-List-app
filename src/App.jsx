import { useEffect, useState } from "react";
import { MdOutlineDeleteOutline } from "react-icons/md";
function App() {
  const [newTask, setNewTask] = useState("");
  // const [tasks, setTasks] = useState([{ text: "joo", completed: false }]);
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, { text: newTask, completed: false }]);
      setNewTask("");
    }
  };
  const deleteTask = (index) => {
    const newTasks = [...tasks];
    newTasks.splice(index, 1);
    setTasks(newTasks);
  };
  const toggleTask = (index) => {
    setTasks(
      tasks.map((task, i) =>
        i === index ? { ...task, completed: !task.completed } : task
      )
    );
  };
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <div className="p-4 rounded shadow w-full h-dvh">
      <div className="w-full h-[90%] bg-white text-black p-5">
        <div className="container flex gap-2 justify-center items-center">
          <input
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            type="text"
            className="input w-full text-white"
          />
          <button className="btn btn-primary" onClick={addTask}>
            Add Task
          </button>
        </div>

        {tasks.map((task, index) => {
          // if (task.completed == true) {
          //   <h1 className="">{task.text}</h1>
          // }
          return (
            <div className="flex flex-col justify-center items-center">
              <div className="card bg-black border w-full mt-4 text-white">
                <div
                  key={index}
                  className=" flex flex-row items-center justify-between "
                >
                  <input
                    onClick={() => toggleTask(index)}
                    checked={task.completed}
                    type="checkbox"
                    className="checkbox bg-white text-black ml-3"
                  ></input>
                  <h1
                    className={` ${
                      task.completed ? "line-through" : "text-white"
                    } `}
                  >
                    {task.text}
                  </h1>
                  <MdOutlineDeleteOutline
                    className="text-4xl mr-3 cursor-pointer"
                    onClick={() => deleteTask(index)}
                  />
                </div>
              </div>
            </div>
          );
        })}
        {tasks.length === 0 && (
          <p className="text-center text-slate-500 mt-8">
            No tasks yet. Add one to get started!
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
