import { useState, useEffect } from "react";
import { Container, Typography, Box, Button, TextField, Paper } from "@mui/material";
import { useTheme } from "../context/ThemeContext"; // Import useTheme

export default function Tasks() {
    const { darkMode } = useTheme(); // Get dark mode state
    const [tasks, setTasks] = useState(() => {
        return JSON.parse(localStorage.getItem("tasks")) || []
    });
    const [formData, setFormData] = useState({
        title: "",
        completed: false
    })
    const [editIndex, setEditIndex] = useState(null)

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks))
    }, [tasks])

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (editIndex !== null) {
            const updated = [...tasks]
            updated[editIndex] = formData
            setTasks(updated)
            setEditIndex(null)
        } else {
            const newTask = { ...formData, id: Date.now() }
            setTasks([...tasks, newTask])
        }
        setFormData({
            title: "",
            completed: false
        })
    }

    const handleToggle = (id) => {
        const updated = tasks.map((t) => t.id === id ? { ...t, completed: !t.completed } : t)
        setTasks(updated)
    }

    const handleDelete = (id) => {
        setTasks(tasks.filter((t) => t.id !== id))
    }

    return (
        <Container sx={{ mt: 4 }}>
            <Typography variant="h4" align="center" gutterBottom>
                Task Manager
            </Typography>
            
            {/* Form with Paper for better dark mode styling */}
            <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
                <Box component="form" onSubmit={handleSubmit}>
                    <TextField 
                        label="Task Title" 
                        name="title" 
                        value={formData.title} 
                        onChange={handleChange} 
                        fullWidth 
                        margin="normal"
                        required
                    />
                    <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>
                        {editIndex !== null ? "Update Task" : "Add Task"}
                    </Button>
                </Box>
            </Paper>

            {/* Tasks List */}
            {tasks.length === 0 ? (
                <Typography variant="body1" align="center" color="text.secondary">
                    No tasks yet. Add one to get started!
                </Typography>
            ) : (
                tasks.map((task) => (
                    <Paper 
                        key={task.id} 
                        elevation={2}
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            mb: 2,
                            p: 2,
                            opacity: task.completed ? 0.7 : 1,
                            transition: "all 0.3s"
                        }}
                    >
                        <Typography 
                            variant="body1" 
                            sx={{ 
                                textDecoration: task.completed ? "line-through" : "none",
                                flexGrow: 1
                            }}
                        >
                            {task.title}
                        </Typography>
                        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                            <Button 
                                variant="outlined" 
                                color={task.completed ? "secondary" : "success"}
                                onClick={() => handleToggle(task.id)}
                                size="small"
                            >
                                {task.completed ? "Incomplete" : "Complete"}
                            </Button>
                            <Button 
                                variant="outlined" 
                                color="primary"
                                onClick={() => {
                                    setFormData(task)
                                    setEditIndex(tasks.findIndex((t) => t.id === task.id))
                                }}
                                size="small"
                            >
                                Edit
                            </Button>
                            <Button 
                                variant="outlined" 
                                color="error" 
                                onClick={() => handleDelete(task.id)}
                                size="small"
                            >
                                Delete
                            </Button>
                        </Box>
                    </Paper>
                ))
            )}
        </Container>
    )
}