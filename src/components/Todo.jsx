import AddTaskForm from "./AddTaskForm";
import SearchTaskForm from "./SearchTaskForm";
import TodoInfo from "./TodoInfo";
import TodoList from "./TodoList";

const Todo = () => {

    const tasks = [
        {id: 'task-1', title: 'Купить молоко', isDone: false},
        {id: 'task-2', title: 'Погладить кота', isDone: true },
    ];

    return (
        <div className="todo">
            <AddTaskForm />
            <SearchTaskForm />
            <TodoInfo 
                total={tasks.length}
                done={tasks.filter(({isDone}) => isDone).length}
            />
            <TodoList tasks={tasks} />
        </div>
    );
}

export default Todo;