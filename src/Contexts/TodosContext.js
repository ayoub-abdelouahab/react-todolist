import { createContext , useContext, useReducer  } from "react";
import todosReducer from "../reducers/todosReducer"

export const TodosContext = createContext([]);
export const DispatchContext = createContext(null);
export const TodosProvider  = ({children}) =>{
    const [todos, dispatch] =useReducer(todosReducer , [])
    return(
        <TodosContext.Provider value={todos}>
            <DispatchContext.Provider value={dispatch}>
                 {children}
            </DispatchContext.Provider>
           
        </TodosContext.Provider>
    )
}
export const useTodosDispatch = () =>{
    return useContext(DispatchContext)
}
export const useTodos = () => {
  const todos = useContext(TodosContext);
  const dispatch = useContext(DispatchContext);
  return { todos, dispatch };
};

export default TodosProvider
// export const TodosContext = createContext([]);
