import React from 'react';
import { RiCloseCircleLine } from 'react-icons/ri';

const TodoItem = ({ todo, toggleTask, removeTask }) => {
  return (
    <div className={todo.completed ? 'todo-row completed' : 'todo-row'}>
      <div
        onClick={() => toggleTask(todo.id)}
        className='todo-row-main'
      >
        {todo.task}
      </div>
      <div className="icons">
        <RiCloseCircleLine onClick={() => removeTask(todo.id)} />
      </div>
    </div>
  );
};
export default TodoItem;
