import * as React from "react";
import CssBaseline from "@mui/material/CssBaseline";
// import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import FormatAlignLeftIcon from "@mui/icons-material/FormatAlignLeft";
import FormatAlignCenterIcon from "@mui/icons-material/FormatAlignCenter";
import FormatAlignRightIcon from "@mui/icons-material/FormatAlignRight";
import FormatAlignJustifyIcon from "@mui/icons-material/FormatAlignJustify";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";

// import component:
import Todo from "./Todo";

import { useContext } from "react";
import { useState } from "react";
import { TodosContext } from "../Contexts/TodosContext";
import { ToastContext } from "../Contexts/ToastContext";
import { useToast } from "../Contexts/ToastContext";
import { useEffect } from "react";
import { useMemo } from "react";
import { useReducer } from "react";

// import uuid
import { v4 as uuidv4 } from "uuid";

// import dialogue
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import todoReducer from "../reducers/todosReducer"
import { useTodos , useTodosDispatch } from "../Contexts/TodosContext";

export default function TodoList() {
  const { todos2, setTodos } = useContext(TodosContext);
  const {todos} = useTodos()
  const dispatch = useTodosDispatch()
  
 // const [todos, dispatch] = useReducer(todoReducer, [])
  const {showHideToast} = useToast()
  const [showdeletealert, setdeletalert] = useState(false);
  const [showformedit, setformedit] = useState(false);
  const [titleInput, setTitleInput] = useState("");
  const [displayTodosType, setDisplayTodosType] = useState("all");
  const [dialogTodo, setDialogTodo] = useState(null);
  // const [updatedTodo, setUpdatedTodo] = useState({});
  //filter arrays
  const completedTodos = useMemo(() => {
    return todos.filter((t) => t.isCompleted);
  }, [todos]);

  const notcompletedTodos = useMemo(() => {
    return todos.filter((t) => !t.isCompleted);
  }, [todos]);

  function openUpdateDialogue(todo) {
    setDialogTodo(todo);
    setformedit(true);
  }
  function changedisplayTodosType(e) {
    setDisplayTodosType(e.target.value);
  }
  function handelDeleteClick() {
    setdeletalert(true);
  }
  function handelCloseDelete() {
    setdeletalert(false);
  }
  function handelDeleteClick() {
    setdeletalert(true);
  }
  function handelCloseEdit() {
    setformedit(false);
  }
  //   function handelDeletConfirmeClick() {
  //   const updatedTodos = todos.filter((t) => t.id !== todo.id);
  //   setTodos(updatedTodos);
  //   setdeletalert(false);
  //   localStorage.setItem("todos", JSON.stringify(updatedTodos));
  // }

  function handelCloseEdit() {
    setformedit(false);
  }
  let todosToBeRendered = todos;

  if (displayTodosType == "completed") {
    todosToBeRendered = completedTodos;
  } else if (displayTodosType == "non-completed") {
    todosToBeRendered = notcompletedTodos;
  }

  const todosJsx = todosToBeRendered.map((t) => {
    return (
      <Todo
        key={t.id}
        todo={t}
        onDeleteRequest={showdeletedialogue}
        showedit={openUpdateDialogue}
      />
    );
  });
  function handelCheckClick(todoId) {
    const updatedTodo = todos.map((t) => {
      if (t.id == todoId) {
        if (t.isCompleted == true) {
          t.isCompleted = false;
        } else {
          t.isCompleted = true;
        }
      }
      return t;
    });
    setTodos(updatedTodo);
    localStorage.setItem("todos", JSON.stringify(updatedTodo));
  }

  function showdeletedialogue(todo) {
    setDialogTodo(todo);
    setdeletalert(true);
  }
  function handelDeletConfirmeClick() {
   
    dispatch({type:"deleted", payload:dialogTodo})
    setdeletalert(false);
   
    showHideToast("Task deleted successfully" , 'error')
  }
  function handeleaddClick() {
    if (!titleInput.trim()) return;

    
   
    dispatch({type:"added" , payload:{Newtitle:titleInput} })
    setTitleInput("");
    showHideToast("Task added successfully")
  }
  useEffect(() => {
    dispatch({type:"get" })
  }, []);
  function handelEditConfirmeClick() {

    dispatch({type:"edited" , payload:dialogTodo })
    setformedit(false);
   
    showHideToast("Task edited successfully")
  }
  return (
    <>
      {/* dialogue for delete */}
      <Dialog
        open={showdeletealert}
        onClose={handelCloseDelete}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {"You really want to delete this task?"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText
            style={{
              background: "#f4dbdbff",
              borderRadius: "15px",
              padding: "10px",
              color: "red",
            }}
            id="alert-dialog-description"
          >
            ⚠️ Warning: This action cannot be undone once confirmed.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handelCloseDelete} style={{ color: "black" }}>
            Close
          </Button>
          <Button
            autoFocus
            onClick={handelDeletConfirmeClick}
            style={{ color: "red" }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      {/* end delete dialogue  */}

      {/* dialogue for edit  */}
      <Dialog
        open={showformedit}
        onClose={handelCloseEdit}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">{" Edit the task"}</DialogTitle>
        <DialogContent>
          <form id="subscription-form">
           <TextField
  autoFocus
  required
  margin="dense"
  label="Task title"
  value={dialogTodo?.title || ""}
  onChange={(e) => {
    setDialogTodo({ ...dialogTodo, title: e.target.value });
  }}
  fullWidth
  variant="standard"
/>

<TextField
  required
  margin="dense"
  label="Task details"
  value={dialogTodo?.details || ""}
  onChange={(e) => {
    setDialogTodo({ ...dialogTodo, details: e.target.value });
  }}
  fullWidth
  variant="standard"
/>


          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={handelCloseEdit} style={{ color: "bleu" }}>
            Close
          </Button>
          <Button
            autoFocus
            onClick={handelEditConfirmeClick}
            style={{ color: "bleu" }}
          >
            Edit
          </Button>
        </DialogActions>
      </Dialog>
      {/* end  edit dialogue */}
      <Container maxWidth="sm" style={{}}>
        <Card
          sx={{ minWidth: 275 }}
          style={{ maxHeight: "80vh", overflow: "scroll" }}
        >
          <CardContent>
            <Typography
              // gutterBottom
              variant="h5"
              //sx={{ color: "text.secondary",  }}
              style={{ fontWeight: "bold" }}
            >
              My To do
            </Typography>
            <Divider />
            {/* filter buttons */}
            <ToggleButtonGroup
              style={{ margin: "30px" }}
              // value={alignment}
              value={displayTodosType}
              exclusive
              onChange={changedisplayTodosType}
              aria-label="text alignment"
              color="primary"
            >
              <ToggleButton size="small" value="non-completed">
                Uncompleted
              </ToggleButton>
              <ToggleButton size="small" value="completed">
                The Completed
              </ToggleButton>

              <ToggleButton size="small" value="all">
                All
              </ToggleButton>
            </ToggleButtonGroup>

            {/* filter buttons end */}
            {/* todo */}

            {todosJsx}
            {/* todo end */}
            {/* input start  */}
            <Grid style={{ marginTop: "20px" }} spacing={2} container>
              <Grid size={8} style={{ fontWeight: "100" }}>
                <TextField
                  id="outlined-basic"
                  label="Task title"
                  variant="outlined"
                  style={{ width: "100%" }}
                  value={titleInput}
                  onChange={(e) => {
                    setTitleInput(e.target.value);
                  }}
                />
              </Grid>
              <Grid
                size={4}
                display={"flex"}
                justifyContent={"center"}
                alignItems={"center"}
              >
                <Button
                  variant="contained"
                  style={{ width: "100%", height: "100%" }}
                  onClick={() => {
                    handeleaddClick();
                  }}
                  disabled={titleInput.trim().length == 0}
                >
                  Add
                </Button>
              </Grid>
            </Grid>
            {/* input end */}
          </CardContent>
        </Card>
      </Container>
    </>
  );
}
