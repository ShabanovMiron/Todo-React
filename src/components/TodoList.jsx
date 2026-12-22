import TodoItem from "./TodoItem";

const TodoList = ({ tasks = [], onDeleteTaskButtonClick, onTaskCompleteChange, filteredTasks }) => {
    const hasTasks = tasks.length > 0; 
    const isEmptyFilteredTasks = filteredTasks?.length === 0

    if (!hasTasks) {
        return (
            <div className="todo__empty-message">Задач пока нет</div>
        );
    }

    if (hasTasks && isEmptyFilteredTasks) {
        return (
        <div className="todo__empty-message">Задачи не найдены</div>
        );
    }

    return (
        <ul className="todo__list">
            {(filteredTasks ?? tasks).map((task) => (
                <TodoItem 
                    className="todo__item"
                    key={task.id}
                    onDeleteButtonClick={onDeleteTaskButtonClick}
                    onTaskCompleteChange={onTaskCompleteChange}
                    {...task}
                />
            ))}
        </ul>
    )
}

export default TodoList;