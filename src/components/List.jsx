import { useEffect, useState } from 'react'
import './List.css'

export const List = (props) => {
    const { task, functions } = props;
    const { editTask, deleteTask, editTaskSetInput } = functions;
    return (
        <div className='list'>
            <div className='list-name'>
                <input type='checkbox' checked={task.completed} onChange={(e)=>editTask({...task,completed: !task.completed})} />
                <span style={task.completed ? {textDecoration: "line-through"} : {}}>{task.head}</span>
            </div>
            <div className='buttons'>
                <button onClick={() => editTaskSetInput(task.id)}>Edit</button>
                <button onClick={() => deleteTask(task.id)}>Delete</button>
            </div>

        </div>
    )
}
