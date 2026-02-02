import { useSelector, useDispatch } from "react-redux";
import Task from "./Task";
import { setFilter } from "../tasksSlice";

function ListTask() {
  const { list, filter } = useSelector(state => state.tasks);
  const dispatch = useDispatch();

  const filteredTasks = list.filter(task => {
    if (filter === "done") return task.isDone;
    if (filter === "notDone") return !task.isDone;
    return true;
  });

  return (
    <div>
      <button onClick={() => dispatch(setFilter("all"))}>All</button>
      <button onClick={() => dispatch(setFilter("done"))}>Done</button>
      <button onClick={() => dispatch(setFilter("notDone"))}>
        Not Done
      </button>

      {filteredTasks.map(task => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
}

export default ListTask;
