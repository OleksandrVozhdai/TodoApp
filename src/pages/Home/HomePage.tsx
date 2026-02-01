import AddTodoButton from "../../components/Buttons/AddTodoButton/AddTodoButton";
import MainAppBar from "../../components/MainAppBar/MainAppBar";
import TodoCard from "../../components/TodoCard/TodoCard";
import { useTodoActions, useTodoFilter, useTodos } from "../../store/useTodoStore";
import React from "react";
import { HomePageContainer } from "./HomePage.styled";
import { Status } from "../../types/todo";

const HomePage = () => {

    const todos = useTodos();
    const filter = useTodoFilter();

    const filteredTodos = React.useMemo(() => {
        if (filter === Status.ALL) return todos;
        return todos.filter(todo => todo.status === filter);
    }, [todos, filter]);

    const { addTodo } = useTodoActions();

    return (
    <HomePageContainer>
        <MainAppBar/>

        {filteredTodos.map((el) => (
            <TodoCard key={el.id} id={el.id} title={el.title} />
        ))}

        {filter === Status.ACTIVE && 
            <AddTodoButton onClick={()=> addTodo("New Todo (Click to edit)")}/>
        } 
    </HomePageContainer>
    )
}

export default HomePage;