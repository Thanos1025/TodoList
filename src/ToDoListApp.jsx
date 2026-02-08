import { useEffect, useRef, useState } from 'react'
import './ToDoListApp.css'
import { List } from './components/List.jsx'

export const ToDoListApp = () => {
    const [tasks, setTasks] = useState([{ id: 1, head: "Sample Task", completed: false }]);
    const [inputTaskName, setInputTaskName] = useState("");
    const [currentEditTask, setCurrentEditTask] = useState(null);
    const [isEditTask, setIsEditTask] = useState(false);
    const input = useRef(null);

    const addTask = () => {
        if (inputTaskName == "") {
            alert("Task name cannot be empty");
            return;
        }
        const newTask = { id: tasks.length + 1, head: inputTaskName, completed: false };
        setTasks([...tasks, newTask]);
        setInputTaskName("");
    }

    const editTask = (editTask) => {
        const updatedTasks = tasks.map((task) => {
            if (task.id === editTask.id) {
                return { ...task, completed: editTask.completed, head: editTask.head };
            }
            return task;
        });
        setTasks(updatedTasks);
        setInputTaskName("");
        setIsEditTask(false);
    }

    const deleteTask = (id) => {
        const updatedTasks = tasks.filter((task) => task.id !== id);
        setTasks(updatedTasks);
    }

    const editTaskSetInput = (id) => {
        setIsEditTask(true);
        input.current.focus();
        const taskToEdit = tasks.find((task) => task.id === id);
        console.log(taskToEdit)
        setInputTaskName(taskToEdit.head);
        setCurrentEditTask(taskToEdit);
    }

    const handleInput = (e) => {
        if (e.key === 'Enter') {
            e.target.blur();
            e.preventDefault();
            if(!isEditTask){
                addTask();
            }else{
                editTask(currentEditTask)
            }
        }
    }

    const handleChange = (e)=>{
        setInputTaskName(e.target.value);
        if(isEditTask){
            setCurrentEditTask({...currentEditTask, head: e.target.value});
        }
    }

    return (
        <div className='container'>
            <h1>To Do List App</h1>
            <div className='header'>
                <h2>Total task: {tasks.length}</h2>
                <h2>Completed task: {tasks.filter(task => task.completed).length}</h2>
                <h2>Pending task: {tasks.filter(task => !task.completed).length}</h2>
            </div>
            <div className='input-section'>
                <input ref={input} type="text" onChange={(e) => handleChange(e)} onKeyDown={(e) => handleInput(e)} value={inputTaskName} placeholder='Add a new task...' />
                {isEditTask ? <button onClick={() => {editTask(currentEditTask); setInputTaskName(""); setIsEditTask(false);}}>Edit Task</button>: <button onClick={() => addTask()}>Add Task</button>}
                {isEditTask ? <button onClick={() => { setIsEditTask(false); setInputTaskName("") }}>Cancel Edit</button> : null}
            </div>
            <div className='list-section'>
                {tasks.map((task) => (
                    <List key={task.id} task={task} functions={{ editTaskSetInput, editTask, deleteTask }} />
                ))}
            </div>
        </div>
    )
}
