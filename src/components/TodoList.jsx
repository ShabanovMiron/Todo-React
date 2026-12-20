import TodoItem from "./TodoItem";

const TodoList = ({ tasks = [], onDeleteTaskButtonClick, onTaskCompleteChange }) => {
    const hasTasks = true; 

    if (!hasTasks) {
        return (
            <div className="todo__empty-message">No tasks available</div>
        );
    }
    return (
        <ul className="todo__list">
            {tasks.map(({id, title, isDone}) => (
                <TodoItem 
                    className="todo__item"
                    key={id}
                    onDeleteButtonClick={onDeleteTaskButtonClick}
                    onTaskCompleteChange={onTaskCompleteChange}
                    id={id}
                    title={title}
                    isDone={isDone}
                />
            ))}
        </ul>
    )
}

export default TodoList;