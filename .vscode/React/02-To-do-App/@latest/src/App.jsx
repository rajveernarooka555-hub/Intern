import React, { useEffect, useState } from 'react';

const App = () => {
  const [todos, setTodos] = useState(() => {
    const storedTodos = localStorage.getItem('todosInternship');
    return storedTodos ? JSON.parse(storedTodos) : [];
  });

  function handleAddTodo(newTodo) {
    console.log(newTodo);
    setTodos((prevTodos) => [...prevTodos, newTodo]);
  }

  function handleDeleteTodo(id) {
    console.log(id);
    setTodos((prevTodos) => prevTodos.filter((prevTodo) => prevTodo.id !== id));
  }

useEffect(() => {
  localStorage.setItem('todosInternship', JSON.stringify(todos));
}, [todos]);

  return (
<div className='flex flex-col items-center p-8 bg-gray-200 w-[50%] ml-[25%] mt-10'>
    <h1 className="text-3xl font-bold text-blue-500 mb-6">React To-Do Application</h1>
    <div className="bg-white rounded-xl shadow-md w-full p-6">
    <AddTodo onAddTodo={handleAddTodo}/>
    <DisplayTodo todos={todos} onDeleteTodo={handleDeleteTodo} setTodos={setTodos}/>
    </div>
  </div>
  )
};

export default App;
function AddTodo({onAddTodo}) {
  const [description, setDescription] = useState('');
  const newTodo = {
    description,
    id: Date.now(),
  };
  return (
    <div className='flex items-center gap-2 mb-4'>
      <input type='text' placeholder='Add Todos' onChange={(e) => setDescription(e.target.value)} value={description} className='grow border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400'/>
      <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition" onClick={() => onAddTodo(newTodo)}>Add ➕</button>
    </div>
  );
}

function DisplayTodo({ todos, onDeleteTodo, setTodos }) {
  function handleEditTodo(id){
    const description = prompt ("Update your todo"); 
    setTodos((todos) => todos.map((todo) => (todo.id === id ? {...todo, description} : todo)));
  }
return (
     <div>
    {todos.length > 0 ? (   
    todos.map((todo) => (
      <div key={todo.id} className='flex justify-between items-center bg-gray-50 hover:bg-gray-100 px-4 py-2 rounded-lg mb-2 shadow-sm'> 
    <span className='text-gray-700 font-medium'>{todo.description}</span>
    <div className="flex gap-3 text-lg cursor-pointer">
      <span onClick={() => handleEditTodo(todo.id)}>✏️</span>
      <span onClick={() => onDeleteTodo(todo.id)}>❌</span>
    </div>
   </div>   
    ))
    ) : (
      <p className='text-center text-gray-700 italic'> Start Adding your to-do</p>
    )}
</div>
);
}