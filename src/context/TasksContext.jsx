import { createContext } from "react";
import useTasks from "../hooks/useTasks";
import useIncompleteTaskScroll from "../hooks/useIncompleteTaskScroll";

export const TasksContext = createContext({})


export const TasksProvider = ({children}) => {   // В этот компонент-обертку выносим все состояние и обработчики задач Todo компонента, что бы разгрузить его
   const {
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
    } = useTasks()
    
    const {
        firstIncompleteTaskRef,
        firstIncompleteTaskId
    } = useIncompleteTaskScroll(tasks)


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