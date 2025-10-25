import "./App.css";
import AddToForm from "./components/AddToForm";
import TodoList from "./components/TodoList";
import TodoSummary from "./components/TodoSummary";
import useTodos from "./hooks/useTodos";

function App() {
    const {
        todos,
        addTodo,
        setTodoCompleted,
        onDeleteTodo,
        deleteAllCompleted,
    } = useTodos();

    return (
        <main className="min-h-screen flex flex-col items-center py-10 space-y-5 overflow-y-auto">
            <h1 className="font-bold text-3xl text-center">Your ToDos</h1>
            <div className="max-w-lg mx-auto bg-slate-100 rounded-md p-5 space-y-6">
                <AddToForm onSubmit={addTodo} />
                <TodoList
                    todos={todos}
                    onCompletedChange={setTodoCompleted}
                    onDelete={onDeleteTodo}
                />
            </div>
            <TodoSummary
                todos={todos}
                deleteAllCompleted={deleteAllCompleted}
            />
        </main>
    );
}

export default App;
