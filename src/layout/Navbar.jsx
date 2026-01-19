import { AppBar, Toolbar, Typography, Button, IconButton, Box } from "@mui/material"
import { Brightness4, Brightness7, Logout } from "@mui/icons-material"
import { useAuth } from "../context/AuthContext"
import { useTheme } from "../context/ThemeContext"
import { useNavigate } from "react-router-dom"

export default function Navbar() {
    const { logout, user } = useAuth()
    const { darkMode, toggleDarkMode } = useTheme()
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        navigate("/login")
    }

    return (
        <AppBar position="static">
            <Toolbar>
                <Typography variant="h6" sx={{ flexGrow: 1 }}>
                    Task Manager
                </Typography>
                
                {user && (
                    <Typography variant="body1" sx={{ mr: 2 }}>
                        Welcome, {user.username || user.email}
                    </Typography>
                )}

                <IconButton 
                    onClick={toggleDarkMode} 
                    color="inherit"
                    sx={{ mr: 2 }}
                >
                    {darkMode ? <Brightness7 /> : <Brightness4 />}
                </IconButton>

                <Button 
                    color="inherit" 
                    onClick={handleLogout}
                    startIcon={<Logout />}
                >
                    Logout
                </Button>
            </Toolbar>
        </AppBar>
    )
}