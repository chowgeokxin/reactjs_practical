

import { useEffect, useState } from "react";
import TodoItem from "../components/ToDoItem";

function Home (){


    const [title, setTaskTitle] = useState<string>('');
    const [task, setTaskList] = useState<string[]>([]);

    const hanldeAddTask = () => {
        console.log(title);
        if(title.trim() === "") return;
        
        setTaskList([...task, title]); // add new task to the list
        
        setTaskTitle("");
    }

    const showCompletedList = () =>{
        
    }

    // The effect runs only when tasks changes
    //will re-render
    useEffect(() => {
        console.log(task); // logs updated task array every time it changes
    }, [task]);

    return <>
        <div className="container mx-auto">
            
            <div className="flex items-center justify-center mt-35">
                <div className="w-120 rounded bg-gray-300">
                    <h2 className="text-2xl font-bold mb-4 text-center">To Do Item</h2>

                    <div className="card-content flex flex-col items-center">
                        <div className="flex items-center justify-center gap-1">
                            <input type="text" name="task_title" className="w-80 bg-white rounded px-3" placeholder="Type your task here ..." value={title} onChange={(e)=>setTaskTitle(e.target.value)}></input>
                            <button className="w-15 bg-indigo-500 hover:bg-fuchsia-500 rounded" onClick={(hanldeAddTask)}>Add</button>
                        </div>

                        <span>--------------------------------------------</span>
                        
                        {/* Task List */}
                        <TodoItem task={task} />
                        {/* <div className="self-start ml-12 flex flex-col gap-2">
                             
                            {task.map((val, index) => (
                                <label key={index} className="flex items-center gap-2 cursor-pointer">
                                    <input type="checkbox" name="checkbox1" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm"/>
                                    {val}
                                </label>
                            ))}
                            
                            //original code step 1
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                type="checkbox"
                                name="checkbox1"
                                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm"
                                />
                                Learn React
                            </label>

                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                type="checkbox"
                                name="checkbox2"
                                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm"
                                />
                                Install TailwindCSS
                            </label>

                        </div> */}
                        <span>--------------------------------------------</span>
                        <button className="bg-blue-500" onClick={(showCompletedList)}>Show Completed Task</button>

                    </div>
                    
                    
                    
                </div>
                
            </div>

            <div></div>



        </div>
        
    </>
}

export default Home;