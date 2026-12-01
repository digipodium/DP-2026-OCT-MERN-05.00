'use client';
import { Trash2 } from 'lucide-react';
import React, { useState } from 'react'
import toast from 'react-hot-toast';

const TodoApp = () => {

    // let count = 0;
    // const [count, setCount] = useState(0);

    const [taskList, setTaskList] = useState([]);

    const addNewTask = (e) => {
        if (e.code === 'Enter') {

            if (!e.target.value.trim()) {
                toast.error('Write a Task First!!');
                return;
            }

            console.log(e.target.value);

            // create new task object
            const newTask = { text: e.target.value, completed: false };

            // update state to add new task
            setTaskList([newTask, ...taskList]);

            toast.success('New Task Added!!');

            // clear input value
            e.target.value = '';
        }
    };

    const deleteTask = (index) => {
        const temp = taskList;
        temp.splice(index, 1);
        setTaskList([...temp]);
        toast.success('Task was deleted');
    };

    return (
        <div className=''>
            <div className='container mx-auto py-10'>

                <h2 className='text-3xl font-bold text-center my-5'>
                    Todo App
                </h2>

                <div className='border rounded-lg shadow-lg'>
                    <div className='p-3'>
                        <input onKeyDown={addNewTask}
                            type="text" className='border w-full p-2' />
                    </div>
                    <div className='border-t p-4'>

                        {
                            taskList.length === 0 ? (
                                <p className='text-gray-500 text-center my-3 font-semibold'>
                                    No Task to Show😢
                                </p>
                            ) : (
                                taskList.map((task, index) => {
                                    return <div key={index} className='border mb-4 rounded-md p-4 flex justify-between items-center'>

                                        <div className='flex gap-5 w-1/3'>

                                            <input type="checkbox"
                                                checked={task.completed}
                                                onChange={(e) => {
                                                    const temp = taskList;
                                                    // update the value of input to completed key
                                                    temp[index].completed = e.target.checked;
                                                    setTaskList([...temp]);
                                                }}
                                            />

                                            <p>{task.text}</p>
                                        </div>

                                        {
                                            task.completed ? (
                                                <p className='text-green-700 bg-green-200 rounded-full px-2'>
                                                    Completed
                                                </p>
                                            ) : (
                                                <p className='text-yellow-700 bg-yellow-200 rounded-full px-2'>
                                                    Pending
                                                </p>
                                            )
                                        }
                                        <button onClick={() => { deleteTask(index) }} className='bg-red-500 text-white rounded-md p-2'>
                                            <Trash2 />
                                        </button>
                                    </div>
                                })
                            )
                        }

                    </div>
                </div>

            </div>
        </div>
    )
}

export default TodoApp;