import React, { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  TextField,
  Typography,
  CircularProgress,
  Link,
  Stack,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import logo from "../../assets/logo.png"; // ✅ Ensure you have logo.png inside src/assets/

const LoginPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await axios.post("http://localhost:7071/api/v1/users/request-login-otp", form);
      navigate("/otp");
    } catch (err) {
      setError(
        err.response?.data?.message || "Invalid login credentials. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        background: "linear-gradient(to right, #f4f4f4, #e9f5ee)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
      }}
    >
      <Card
        sx={{
          width: 400,
          boxShadow: 6,
          borderRadius: 3,
          p: 3,
          backgroundColor: "#fff",
        }}
      >
        <CardContent>
          {/* Logo */}
          <Box display="flex" justifyContent="center" mb={3}>
            <CardMedia
              component="img"
              image={logo}
              alt="Credit Jambo Logo"
              sx={{
                width: 100,
                height: 100,
                objectFit: "contain",
              }}
            />
          </Box>

          {/* Title */}
          <Typography
            variant="h5"
            fontWeight="bold"
            align="center"
            gutterBottom
            sx={{ color: "rgb(28, 174, 79)" }}
          >
            Sign In to Credit Jambo
          </Typography>

          {/* Subtitle */}
          <Typography
            variant="body2"
            align="center"
            color="textSecondary"
            mb={2}
          >
            Welcome back! Please enter your credentials.
          </Typography>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <TextField
              label="Username"
              name="username"
              fullWidth
              margin="normal"
              value={form.username}
              onChange={handleChange}
              required
            />
            <TextField
              label="Password"
              name="password"
              type="password"
              fullWidth
              margin="normal"
              value={form.password}
              onChange={handleChange}
              required
            />

            {error && (
              <Typography
                color="error"
                variant="body2"
                sx={{ mt: 1, textAlign: "center" }}
              >
                {error}
              </Typography>
            )}

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                mt: 3,
                bgcolor: "rgb(28, 174, 79)",
                py: 1.3,
                fontWeight: "bold",
                fontSize: "16px",
                textTransform: "none",
                "&:hover": {
                  bgcolor: "#219c5a",
                },
              }}
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : "Sign In"}
            </Button>
          </form>

          {/* Links */}
          <Stack
            direction="column"
            spacing={1}
            alignItems="center"
            mt={3}
          >
            <Link
              component="button"
              variant="body2"
              onClick={() => navigate("/forgot-password")}
              sx={{
                color: "#000",
                textDecoration: "none",
                "&:hover": { textDecoration: "underline" },
              }}
            >
              Forgot your password?
            </Link>

            <Typography variant="body2">
              Don’t have an account?{" "}
              <Link
                component="button"
                onClick={() => navigate("/register")}
                sx={{
                  color: "rgb(28, 174, 79)",
                  fontWeight: 600,
                  textDecoration: "none",
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                Sign up
              </Link>
            </Typography>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default LoginPage;
