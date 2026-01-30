import { useEffect, useState } from 'react'
import Title from "./components/Title";
import AddTask from "./components/AddTask";
import Tasks from "./components/Tasks";

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      const response = await fetch("http://127.0.0.1:5000/api/tasks");
      const data = await response.json();
      setTasks(data);
    }
    fetchTasks();
  }, []);

    async function onTaskClick(taskId) {
      try {
        const response = await fetch(`http://127.0.0.1:5000/api/complete-task/${taskId}`, 
          {method: "POST"}
        );
        if (!response.ok) {
          throw new Error("Erro ao completar tarefa");
        }
        const newTasks = tasks.map((task) => {
          if (task.id === taskId) {
            return { ...task, isCompleted: !task.isCompleted };
          }

          return task;
        });
        setTasks(newTasks);
      } catch (error) {
        console.log(error);
      }
  }

  async function onDeleteTaskClick(taskId) {
    try {
      const response = await fetch(`http://127.0.0.1:5000/api/delete-task/${taskId}`, 
        {method: "DELETE"}
      );
      if (!response.ok) {
        throw new Error("Erro ao deletar tarefa");
      }
      const newTasks = tasks.filter((task) => task.id !== taskId);
      setTasks(newTasks);
    } catch (error) {
      console.log(error);
    }
  }

  async function onAddTaskSubmit(title, description) {
    const newTask = {
      title,
      description,
      isCompleted: false,
    };

    try {
      const response = await fetch("http://127.0.0.1:5000/api/add-task", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(newTask)
      });
      
      const resultado = await response.json();
      setTasks([...tasks, resultado]);
    }
    catch (error) {
      console.log(error)
    }
  } 

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
       <Title>Gerenciador de Tarefas</Title>
        <AddTask onAddTaskSubmit={onAddTaskSubmit} />
        <Tasks tasks={tasks} onTaskClick={onTaskClick} onDeleteTaskClick={onDeleteTaskClick} />
      </div>
    </div>
  );
}

export default App
