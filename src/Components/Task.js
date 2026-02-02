import { useDispatch } from "react-redux";
import { toggleDone, editTask } from "../tasksSlice";
import { useState } from "react";

function Task({ task }) {
  const dispatch = useDispatch();
  const [edit, setEdit] = useState(false);
  const [text, setText] = useState(task.description);

  const save = () => {
    dispatch(editTask({ id: task.id, description: text }));
    setEdit(false);
  };

  return (
    <div>
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch(toggleDone(task.id))}
      />

      {edit ? (
        <>
          <input
            value={text}
            onChange={e => setText(e.target.value)}
          />
          <button onClick={save}>Save</button>
        </>
      ) : (
        <span
          style={{
            textDecoration: task.isDone ? "line-through" : "none",
          }}
        >
          {task.description}
        </span>
      )}

      <button onClick={() => setEdit(!edit)}>Edit</button>
    </div>
  );
}

export default Task;
