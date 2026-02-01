import { create } from "zustand";
import { type TodoStatus, Status } from "../types/todo";

export type Todo = {
    id: number;
    title: string;
    status: TodoStatus;
}

type TodoActions = { 
    setFilter: (filter: FilterStatus) => void;
    addTodo: (title:string) => void;
    removeTodo: (id:number) => void;
    deleteTodo: (id:number) => void;
    completeTodo: (id:number) => void;
    unCompleteTodo: (id:number) => void;
    renameTodo: (id:number, title:string) => void;
    getTodo: (id:number) => Todo | undefined;
}

type FilterStatus = TodoStatus;

type TodoState = {
    todos: Todo[];
    filter: FilterStatus;
    actions: TodoActions;
}

const useTodoStore = create<TodoState>((set, get) => ({
    todos: [],
    filter: Status.ACTIVE,
    actions: {
        setFilter: (filter) => set({ filter }),
        addTodo: (title:string) =>
            set((state) => ({
                todos: [...state.todos, {id: Date.now(), title, status: Status.ACTIVE}],
                filter: state.filter !== Status.COMPLETED ? Status.ACTIVE : state.filter
            })),
        removeTodo: (id:number) => 
            set((state) => ({
                todos: state.todos.map((todo) => 
                    todo.id === id ? {...todo, status: Status.REMOVED}:todo)
            })),
        deleteTodo: (id:number) =>
            set((state) => ({
                todos: state.todos.filter((todo) => todo.id !== id)
            })),
        completeTodo: (id:number) =>
            set((state) => ({
                todos: state.todos.map((todo) => 
                    todo.id === id ? {...todo, status: Status.COMPLETED}:todo)
            })),
        unCompleteTodo: (id:number) =>
            set((state) => ({
                todos: state.todos.map((todo) => 
                    todo.id === id ? {...todo, status: Status.ACTIVE} : todo)
            })),
        renameTodo: (id, newTitle) =>
            set(state => ({
                todos: state.todos.map((todo) =>
                    todo.id === id ? { ...todo, title: newTitle } : todo
                )
            })),
        getTodo: (id:number)=>{
            return get().todos.find((todo) => todo.id === id);
        }
    }
}));

export const useTodos = () => useTodoStore((state)=>state.todos);
export const useTodoActions = () => useTodoStore((state)=>state.actions);
export const useTodoFilter = () => useTodoStore((state) => state.filter);

export const useFilteredTodos = () => {
    const todos = useTodoStore((state) => state.todos); 
    const filter = useTodoStore((state) => state.filter);

    return todos.filter(todo => {
        if (filter === Status.ALL) return todo.status !== Status.REMOVED;
        return todo.status === filter;
    });
};