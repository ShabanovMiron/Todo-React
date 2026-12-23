const useTasksLocalStorage = () => {    // В этот хук выносится логика взаимодействия с localStorage, 
    const savedTasks =  localStorage.getItem('tasks')   //что бы useTasks только управлял данными, а не хранил их

    const saveTasks = (tasks) => {
        localStorage.setItem('tasks', JSON.stringify(tasks))
    }

    return {
        savedTasks: savedTasks ? JSON.parse(savedTasks) : null,
        saveTasks,
    }
}


export default useTasksLocalStorage