import logo from "./logo.svg";
import "./App.css";
import "./Components/TodoList";
import TodoList from "./Components/TodoList";
import MySnackBar from "./Components/MySnackBar";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import "./Contexts/TodosContext"
import { useState } from "react";
import React from "react";

// import uuid
import { v4 as uuidv4 } from "uuid";
import { TodosContext  } from "./Contexts/TodosContext";
import {ToastContext} from "./Contexts/ToastContext"
import {ToastProvider} from "./Contexts/ToastContext"
import {TodosProvider} from "./Contexts/TodosContext"
const theme = createTheme({
typography:{
  fontFamily:[
    "A"
  ]
},
palette:{
  primary:{
    main:"#2e7d32"
  }
}
});
const initialtodos = [


  


];
function App() {
  const [todos, setTodos] = useState(initialtodos)


  return (
    <ThemeProvider theme={theme}>
      <TodosProvider>
      <ToastProvider >
    <div
      className="App"
      style={{
        
        height:"100vh",
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
       
        background: "#191b1f",
        
      }}
    >
      
       
          <TodoList />
        
      
    </div>
    </ToastProvider>
    </TodosProvider>
    </ThemeProvider>
  );
}

export default App;
