import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import {set, useForm} from "react-hook-form"
import { useNavigate } from "react-router-dom";
import {Container,Box,Typography,TextField,Button,InputAdornment,IconButton, Paper} from "@mui/material"
import {Visibility,VisibilityOff} from "@mui/icons-material"

export default function Signup(){
    const {register,handleSubmit,formState:{errors}} = useForm()
    const navigate = useNavigate()
    const {signup} = useAuth()
    const onSubmit = (data) => {
        signup(data)
        navigate("/")
    }
    const [showPassword,setShowPassword] = useState(false)
    const [showConfirmPassword,setShowConfirmPassword] = useState(false)

    const togglePassword = () => {
        setShowPassword(!showPassword)
    }

    const toggleConfirmPassword = () => {
        setShowConfirmPassword(!showConfirmPassword)
    }

    return(
        <Container component={Paper} maxWidth="sm" sx={{mt:8,p:4}}>
        <Typography variant="h4" align="center" gutterBottom>
          Sign Up
        </Typography>
        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 2 }}>
            <TextField label="username" fullWidth margin="normal" {...register("username", { required: "Username is required" })} />
            {errors.username && <Typography color="error">{errors.username.message}</Typography>}
            
            <TextField label="Email" type="email" fullWidth margin="normal" {...register("email", { required: "Email is required" })} />
            {errors.email && <Typography color="error">{errors.email.message}</Typography>}

            <TextField label="Password" type={showPassword ? "text" : "password"} fullWidth margin="normal" {...register("password", { required: "Password is required", minLength: { value: 6, message: "Password must be at least 6 characters long" } })} 
            slotProps={{
                input:{
                    endAdornment:(
                        <InputAdornment position="end">
                            <IconButton onClick={togglePassword} >
                                {showPassword ? <VisibilityOff/> : <Visibility/>}
                            </IconButton>
                        </InputAdornment>
                    )
                }
            }}
            />
            {errors.password && <Typography color="error">{errors.password.message}</Typography>}
            <TextField label="confirm password" type={showConfirmPassword ? "text" : "password"} fullWidth margin="normal" {...register("confirmPassword", { required: "Confirm Password is required",  })} 
            slotProps={{
                input:{
                    endAdornment:(
                        <InputAdornment position="end">
                            <IconButton onClick={toggleConfirmPassword} >
                                {showConfirmPassword ? <VisibilityOff/> : <Visibility/>}
                            </IconButton>
                        </InputAdornment>
                    )
                }
            }}
            />
            {errors.confirmPassword && <Typography color="error">{errors.confirmPassword.message}</Typography>}
            <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
                Sign Up
            </Button>
            <Button onClick={() => navigate("/login")} variant="outlined" color="primary" fullWidth sx={{ mt: 2 }}>
                Login Here
            </Button>
          </Box>
        </Container>
       
    )
}