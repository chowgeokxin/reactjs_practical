import { useEffect, useState } from "react";

interface TaskListProps {
  task: string[];
}

function TodoItem({task} : TaskListProps){
    const [checked, setChecked] = useState<boolean[]>(() => task.map(() => false));

    const handleChecked = (index:number) => {
        console.log("index : "+index);
        console.log(checked);

        const newCheckedList = [...checked];
        console.log("new arr: "+newCheckedList);
        
        newCheckedList[index] = !newCheckedList[index];
        console.log("new arr: "+newCheckedList[index]);

        setChecked(newCheckedList);
        
    };

    useEffect(() => {
        console.log("result :"+checked);
    }, [checked]);

    return (
        <div className="self-start ml-12 flex flex-col gap-2">
                             
            {task.map((val, index) => (
                <label key={index} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" name="checkbox1" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm" checked={checked[index]} onChange={() => handleChecked(index)}/>
                    {/* onChange={(e) => setChecked(e.target.checked)}/> */}
                    {val}
                </label>
            ))}
        </div>
    );
}

export default TodoItem;