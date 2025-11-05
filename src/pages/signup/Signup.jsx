import React, { useState } from "react";
import "./signup.scss";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { TextField, Button, CircularProgress, InputAdornment, IconButton } from "@mui/material";
import { Person, Email, Phone, Lock, Visibility, VisibilityOff, AccountCircle } from "@mui/icons-material";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Signup = () => {
  const [formData, setFormData] = useState({
    names: "",
    username: "",
    email: "",
    phoneNumber: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const validatePhoneNumber = (phone) => {
    // Rwanda phone number format: 250XXXXXXXXX
    const phoneRegex = /^250\d{9}$/;
    return phoneRegex.test(phone);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Validate phone number
    if (!validatePhoneNumber(formData.phoneNumber)) {
      toast.error("Phone number must be in format: 250XXXXXXXXX");
      setLoading(false);
      return;
    }

    // Validate password length
    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters long");
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_BASE_URL}/users/register`,
        formData
      );

      toast.success(response.data.message || "Registration successful! Redirecting to login...", {
        position: "top-right",
        autoClose: 2000,
      });

      // Clear form
      setFormData({
        names: "",
        username: "",
        email: "",
        phoneNumber: "",
        password: "",
      });

      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      const errorMessage = err.response?.data?.message || "Registration failed!";
      toast.error(errorMessage, {
        position: "top-right",
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">
      <ToastContainer />
      <div className="signup-container">
        <h2>Create Account ✨</h2>
        <p>Join our platform and manage your account easily.</p>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Full Name"
            variant="outlined"
            value={formData.names}
            onChange={handleChange("names")}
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
            label="Username"
            variant="outlined"
            value={formData.username}
            onChange={handleChange("username")}
            required
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <AccountCircle sx={{ color: "#1e5631" }} />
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
            label="Email Address"
            type="email"
            variant="outlined"
            value={formData.email}
            onChange={handleChange("email")}
            required
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Email sx={{ color: "#1e5631" }} />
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
            label="Phone Number (250XXXXXXXXX)"
            variant="outlined"
            value={formData.phoneNumber}
            onChange={handleChange("phoneNumber")}
            required
            placeholder="250780000000"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Phone sx={{ color: "#1e5631" }} />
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
            value={formData.password}
            onChange={handleChange("password")}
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
            {loading ? <CircularProgress size={24} color="inherit" /> : "Sign Up"}
          </Button>
        </form>

        <div className="footer-links">
          <span onClick={() => navigate("/login")}>
            Already have an account? Sign In
          </span>
        </div>
      </div>
    </div>
  );
};

export default Signup;