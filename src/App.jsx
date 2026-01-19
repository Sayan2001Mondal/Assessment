import { useAuth } from "./context/AuthContext"
import { useTheme } from "./context/ThemeContext"
import { Route, Routes } from "react-router-dom"
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material"
import { useMemo } from "react"
import Navbar from "./layout/Navbar"
import Signup from "./pages/Signup"
import Login from "./pages/Login"
import Tasks from "./pages/Tasks"
import ProtectedRoute from "./components/ProtectedRoute"

function App() {
  const { user } = useAuth()
  const { darkMode } = useTheme()

  // Create MUI theme based on dark mode
  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? "dark" : "light",
          primary: {
            main: "#1976d2",
          },
          secondary: {
            main: "#dc004e",
          },
          success: {
            main: "#2e7d32",
          },
        },
      }),
    [darkMode]
  )

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline /> {/* This applies baseline styles and background colors */}
      {user && <Navbar />}
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<ProtectedRoute><Tasks /></ProtectedRoute>} />
      </Routes>
    </ThemeProvider>
  )
}

export default App