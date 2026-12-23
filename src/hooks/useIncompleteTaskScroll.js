import { useRef } from "react"

const useIncompleteTaskScroll = (tasks) => {    // В этот хук выносится скролл к невыполненной задаче, т.к это относится к UX-логике,
                                                // а не к бизнес-логике управления задачами
    const firstIncompleteTaskRef = useRef(null)
    const firstIncompleteTaskId = tasks.find(({isDone}) => !isDone)?.id

    return {
        firstIncompleteTaskId,
        firstIncompleteTaskRef
    }
}


export default useIncompleteTaskScroll