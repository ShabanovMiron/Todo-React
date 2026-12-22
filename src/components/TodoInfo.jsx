import { memo } from "react";   

const TodoInfo = ({total, done, onDeleteAllButtonClick }) => {

    const hasTasks = total > 0;

    return (
        <div className="todo__info">
            <div className="todo__total-tasks">
                Done {done} of {total}
            </div>
            {hasTasks && (
                <button 
                    className="todo__delete-all-button" 
                    type="button"
                    onClick={onDeleteAllButtonClick}
                >
                    Delete all
                </button>                
            )}
      </div>
    );
}

export default memo(TodoInfo);