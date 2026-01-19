import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate} from "react-router-dom";
import { useForm } from "react-hook-form";
import { Container,TextField,Typography,Paper,Box,Button,IconButton,InputAdornment } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";

export default function Login() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const { login } = useAuth();
    const [showPassword, setShowPassword] = useState(false);

    const togglePassword = () => {
        setShowPassword(!showPassword);
    };

    const onSubmit = (data) => {
        login(data.email,data.password);
        navigate("/");
    };

    return (
        <Container component={Paper} maxWidth="sm" sx={{ mt: 8, p: 4 }}>
            <Typography variant="h4" align="center" gutterBottom>
                Login
            </Typography>
            <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 2 }}>
                <TextField
                    label="Email"
                    type="email"
                    fullWidth
                    margin="normal"
                    {...register("email", { required: "Email is required" })}
                />
                {errors.email && <Typography color="error">{errors.email.message}</Typography>}

                <TextField
                    label="Password"
                    type={showPassword ? "text" : "password"}
                    fullWidth
                    margin="normal"
                    {...register("password", { required: "Password is required" })}
                    slotProps={{
                        input: {
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton onClick={togglePassword}>
                                        {showPassword ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            )
                        }
                    }}
                />
                {errors.password && <Typography color="error">{errors.password.message}</Typography>}

                <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
                    Login
                </Button>
                <Button onClick={() => navigate("/signup")} variant="outlined" color="primary" fullWidth sx={{ mt: 2 }}>
                    Sign Up Here
                </Button>
            </Box>
        </Container>
    );
}