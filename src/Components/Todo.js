import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import "../App.css";
// icons import
import CheckIcon from "@mui/icons-material/Check";
import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import TextField from "@mui/material/TextField";

import { useContext, useState } from "react";
import { useTodos , useTodosDispatch } from "../Contexts/TodosContext";
import { ToastContext } from "../Contexts/ToastContext";
import { useToast } from "../Contexts/ToastContext";
import { useReducer } from "react";
// import dialogue
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
export default function Todo({ todo, onDeleteRequest, showedit }) {
  // const { todos, setTodos } = useContext(TodosContext);
  const [showdeletealert, setdeletalert] = useState(false);
  const { showHideToast } = useContext(ToastContext);
    const {todos} = useTodos()
    const dispatch = useTodosDispatch()
  // const [todos, dispatch] = useReducer(todoReducer, []);
  // const {showHideToast} = useToast()
  const [showformedit, setformedit] = useState(false);
  const [updatedTodo, setUpdatedTodo] = useState({
    title: todo.title,
    details: todo.details,
  });
  // event handler functions
  function handelCheckClick() {
    dispatch({ type: "check", payload: todo });
    showHideToast(
      todo.isCompleted ? "Task marked as incomplete" : "Task completed ✅"
    );
  }
  function handelDeleteClick() {
    // alert(todo.id)
    onDeleteRequest(todo);
  }
  function handelEditClick() {
    showedit(todo);
  }
  function handelCloseDelete() {
    setdeletalert(false);
  }
  function handelCloseEdit() {
    setformedit(false);
  }
  function handelDeletConfirmeClick() {
    dispatch({ type: "deleted", payload: todo });
    setdeletalert(false);
    showHideToast("Task deleted 🗑️", "error");
  }

  function handelEditConfirmeClick() {
    dispatch({
      type: "edited",
      payload: { ...todo, ...updatedTodo },
    });
    setformedit(false);
    showHideToast("Task updated ✏️");
  }

  return (
    <>
      <Card
        className="todoCard"
        sx={{
          minWidth: 275,
          background: "#1e2ea8ff",
          color: "white",
          marginTop: "20px",
        }}
      >
        <CardContent>
          <Grid container>
            <Grid xs={8} size={8}>
              <Typography
                // gutterBottom
                variant="h5"
                sx={{
                  textAlign: "left",
                  fontWeight: "300",
                  textDecoration: todo.isCompleted ? "line-through" : "none",
                }}

                //sx={{ color: "text.secondary",  }}
              >
                {todo.title}
              </Typography>
              <Typography
                // gutterBottom
                variant="h6"
                sx={{ textAlign: "left", fontWeight: "100" }}
                //sx={{ color: "text.secondary",  }}
              >
                {todo.details}
              </Typography>
            </Grid>
            <Grid
              size={4}
              sx={4}
              display="flex"
              justifyContent="space-evenly"
              alignItems="center"
            >
              {" "}
              <CheckIcon
                onClick={() => {
                  handelCheckClick();
                }}
                className="iconbutton"
                style={{
                  color: todo.isCompleted ? "white" : "#8bc34a",
                  background: todo.isCompleted ? "#8bc34a" : "white",
                  borderRadius: "50%",
                  border: "solid #8bc34a 3px",
                }}
              />
              <ModeEditOutlineOutlinedIcon
                className="iconbutton"
                onClick={handelEditClick}
                style={{
                  color: "#1769aa",
                  background: "white",
                  borderRadius: "50%",
                  border: "solid #1769aa 3px",
                }}
              />
              <DeleteOutlineOutlinedIcon
                className="iconbutton"
                onClick={handelDeleteClick}
                style={{
                  color: "#b23c17",
                  background: "white",
                  borderRadius: "50%",
                  border: "solid #b23c17 3px",
                }}
              />
            </Grid>
          </Grid>

          {/* filter buttons */}

          {/* filter buttons end */}
        </CardContent>
      </Card>
    </>
  );
}
