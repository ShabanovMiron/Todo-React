// Тут будет храниться то, что используется во многих местах, например
//список задач, ссылки на элементы(рефы), функции-обработчики(event handlers) 
//- все эти данные относятся к управлению задачами, поэтому их удобно хранить вместе

import { createContext, useState, useEffect, useRef, useCallback, useMemo } from "react";

export const TasksContext = createContext({})


export const TasksProvider = ({children}) => {   // В этот компонент-обертку выносим все состояние и обработчики задач Todo компонента, что бы разгрузить его
   
    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem('tasks')

        if(savedTasks) {
            return JSON.parse(savedTasks)
        }
        return [
            {id: 'task-1', title: 'Купить молоко', isDone: false},
            {id: 'task-2', title: 'Погладить кота', isDone: true },
        ]
    });

    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [searchQuery, setSearchQuery] = useState('')

    const newTaskInputRef = useRef(null)
    const firstIncompleteTaskRef = useRef(null)
    const firstIncompleteTaskId = tasks.find(({isDone}) => !isDone)?.id

    const deleteAllTasks = useCallback(() => {      // обработчик удаления всех задач
        const isConfirmed = confirm('Вы уверены что хотите удалить все задачи?')
        
        if (isConfirmed){
            setTasks([])
        }
    }, [])

    const deleteTask = useCallback((taskId) => {    // обработчик удаления одной задачи
        setTasks(
            tasks.filter((task) => task.id !== taskId)
        )
    }, [tasks])

    const toggleTaskComplete = useCallback((taskId, isDone) => {    // обработчик переключения "выпонено"
        setTasks(
            tasks.map((task) => {
                if (task.id === taskId)
                    return {...task, isDone }

                return task
            })
        )
    }, [tasks])

    const addTask = useCallback(() => {     // обработчик добавления задачи
        if (newTaskTitle.trim().length > 0) {
            const newTask = {
                id: crypto?.randomUUID() ?? Date.now().toString(),
                title: newTaskTitle,
                isDone: false,
            }
            setTasks((prevTasks) => [...prevTasks, newTask]);
            setNewTaskTitle('');
            setSearchQuery('')
            newTaskInputRef.current.focus()
        }
    },[newTaskTitle])
    
    useEffect(() => {       //Передает в localStorage массив объектов-тасков
        localStorage.setItem('tasks', JSON.stringify(tasks))
    }, [tasks])

    useEffect(() => {       //Делает фокус на поле ввода
        newTaskInputRef.current.focus()
    }, [])

    const filteredTasks = useMemo(() => {
        const clearSearchQuery = searchQuery.trim().toLowerCase()

        return clearSearchQuery.length > 0
            ? tasks.filter(({title}) => title.toLowerCase().includes(clearSearchQuery))
            : null
    }, [searchQuery, tasks])
    
    return (
        <TasksContext.Provider
            value={{    // в формате объекта{} перечисляются все сущности, которые мы хотим использовать в дочерних копонентах
                tasks,
                filteredTasks,
                firstIncompleteTaskRef,
                firstIncompleteTaskId,
                deleteTask,
                deleteAllTasks,
                toggleTaskComplete,

                newTaskTitle,
                setNewTaskTitle,
                searchQuery,
                setSearchQuery,
                newTaskInputRef,
                addTask
            }}
        >
            {children}
        </TasksContext.Provider>
    )
}