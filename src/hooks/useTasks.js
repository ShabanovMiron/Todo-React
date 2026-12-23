import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import useTasksLocalStorage from "./useTasksLocalStorage";

const useTasks = () => {    // Кастомный хук, хранящий в себе все данные относящиеся к бизнес-логике управления задачами
    const {
        savedTasks,
        saveTasks
    } = useTasksLocalStorage()

    const [tasks, setTasks] = useState(savedTasks ?? [  //В случае отсутствия данных в savedTasks, передается начальный массив задач
            {id: 'task-1', title: 'Купить молоко', isDone: false},   // 
            {id: 'task-2', title: 'Погладить кота', isDone: true },
        ])

    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [searchQuery, setSearchQuery] = useState('')

    const newTaskInputRef = useRef(null)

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
        saveTasks(tasks)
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


    return {  
         // в формате объекта{} перечисляются все сущности, которые мы хотим использовать в дочерних копонентах
        tasks,
        filteredTasks,
        deleteTask,
        deleteAllTasks,
        toggleTaskComplete,
        newTaskTitle,
        setNewTaskTitle,
        searchQuery,
        setSearchQuery,
        newTaskInputRef,
        addTask
    }
}

export default useTasks