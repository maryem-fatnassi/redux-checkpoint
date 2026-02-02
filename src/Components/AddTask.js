import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../tasksSlice";

function AddTask() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const submit = () => {
    if (!text) return;

    dispatch(
      addTask({
        id: Date.now(),
        description: text,
        isDone: false,
      })
    );

    setText("");
  };

  return (
    <div>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="New task..."
      />
      <button onClick={submit}>Add</button>
    </div>
  );
}

export default AddTask;
