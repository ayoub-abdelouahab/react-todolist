// import uuid
import { v4 as uuidv4 } from "uuid";

export default function reducer(currentTodos, action) {
  switch (action.type) {
    case "added": {
      const newTodo = {
        id: uuidv4(),
        title: action.payload.Newtitle,
        details: "",
        isCompleted: false,
      };
      const updatedTodo = [...currentTodos, newTodo];
      localStorage.setItem("todos", JSON.stringify(updatedTodo));

      return updatedTodo;
    }
    case "deleted": {
      const updatedTodos = currentTodos.filter(
        (t) => t.id !== action.payload.id
      );
      localStorage.setItem("todos", JSON.stringify(updatedTodos));

      return updatedTodos;
    }
    case "edited": {
      const updatedTodos = currentTodos.map((t) => {
        if (t.id === action.payload.id) {
          return {
            ...t,
            title: action.payload.title,
            details: action.payload.details,
          };
        }
        return t;
      });

      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      return updatedTodos;
    }

    case "get": {
      const storageTodos = JSON.parse(localStorage.getItem("todos"));
      if (storageTodos && Array.isArray(storageTodos)) {
        return storageTodos;
      }
    }
    case "check": {
      const updatedTodos = currentTodos.map((t) =>
        t.id === action.payload.id
          ? { ...t, isCompleted: !t.isCompleted } // قلب الحالة
          : t
      );
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      return updatedTodos;
    }

    // case "check": {
    //   const updatedTodo = currentTodos.map((t) => {
    //     if (t.id == action.payload.id) {
    //       if (t.isCompleted == true) {
    //         t.isCompleted = false;
    //       } else {
    //         t.isCompleted = true;
    //       }
    //     }
    //     return t;
    //   });
    //   localStorage.setItem("todos", JSON.stringify(updatedTodo));
    //   return updatedTodo;
    // }

    default: {
      throw Error("Uknowing Action !" + action.type);
    }
  }
  return [];
}
