import { useState } from "react";

interface AddTodoFormProps {
    onSubmit: (title: string) => void;
}

export default function AddToForm({onSubmit}: AddTodoFormProps) {
    const [input, setInput] = useState("");

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if(!input.trim()) return;

        onSubmit(input);
        setInput("");
    }

    return (
        <form
            action=""
            className="flex"
            onSubmit={handleSubmit}
        >
            <input
                type="text"
                name=""
                id=""
                placeholder="What needs to be done ?"
                className="rounded-s-md h-12 p-1 grow border border-gray-400"
                value={input}
                onChange={(e) => {
                    setInput(e.target.value);
                }}
            />

            <button
                type="submit"
                className="w-16 rounded-e-md bg-slate-900 text-white hover:bg-slate-800"
            >
                Add
            </button>
        </form>
    );
}
