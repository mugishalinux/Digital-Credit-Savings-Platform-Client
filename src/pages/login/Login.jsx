import React, { useState } from "react";
import "./login.scss";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { TextField, Button, CircularProgress, InputAdornment, IconButton } from "@mui/material";
import { Visibility, VisibilityOff, Person, Lock } from "@mui/icons-material";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        `${API_BASE_URL}/api/v1/users/request-login-otp`,
        { username, password }
      );

      toast.success(res.data.message || "OTP sent to your email! Please check your inbox.", {
        position: "top-right",
        autoClose: 3000,
      });

      sessionStorage.setItem("pendingUsername", username);

      setTimeout(() => {
        navigate("/verify-otp");
      }, 1500);

    } catch (err) {
      const errorMessage = err.response?.data?.message || "Invalid credentials!";
      toast.error(errorMessage, {
        position: "top-right",
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <ToastContainer />
      <div className="login-container">
        <h2>Welcome Back 👋</h2>
        <p>Sign in to access your account</p>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Username"
            variant="outlined"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Person sx={{ color: "#1e5631" }} />
                </InputAdornment>
              ),
            }}
            sx={{
              marginBottom: "15px",
              "& .MuiOutlinedInput-root": {
                "&:hover fieldset": {
                  borderColor: "#1e5631",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#1e5631",
                },
              },
              "& .MuiInputLabel-root.Mui-focused": {
                color: "#1e5631",
              },
            }}
          />

          <TextField
            fullWidth
            label="Password"
            type={showPassword ? "text" : "password"}
            variant="outlined"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Lock sx={{ color: "#1e5631" }} />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              marginBottom: "20px",
              "& .MuiOutlinedInput-root": {
                "&:hover fieldset": {
                  borderColor: "#1e5631",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#1e5631",
                },
              },
              "& .MuiInputLabel-root.Mui-focused": {
                color: "#1e5631",
              },
            }}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={loading}
            sx={{
              background: "#1e5631",
              color: "#fff",
              padding: "12px",
              fontSize: "16px",
              textTransform: "none",
              "&:hover": {
                background: "#164421",
              },
              "&:disabled": {
                background: "#ccc",
              },
            }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : "Sign In"}
          </Button>
        </form>

        <div className="footer-links">
          <span onClick={() => navigate("/signup")}>Create Account</span>
          <span>Forgot Password?</span>
        </div>
      </div>
    </div>
  );
};

export default Login;