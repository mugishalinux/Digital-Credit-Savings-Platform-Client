import React, { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Container,
  TextField,
  Typography,
  Alert,
} from "@mui/material";
import { registerUser } from "../../api/userService";
import logo from "../../assets/logo.png";

export default function RegisterPage() {
  const [form, setForm] = useState({
    names: "",
    username: "",
    email: "",
    phoneNumber: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({});

    try {
      const res = await registerUser(form);
      setMessage({ type: "success", text: res.data.message });
      setForm({ names: "", username: "", email: "", phoneNumber: "", password: "" });
    } catch (err) {
      const error = err.response?.data?.message || "Registration failed";
      setMessage({ type: "error", text: error });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Card
        sx={{
          p: 4,
          borderRadius: 4,
          boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
          textAlign: "center",
        }}
      >
        <CardContent>
          <Box display="flex" justifyContent="center" mb={2}>
            <img src={logo} alt="Logo" width="80" />
          </Box>
          <Typography variant="h5" fontWeight="600" color="primary" mb={2}>
            Create Your Account
          </Typography>
          {message.text && (
            <Alert severity={message.type} sx={{ mb: 2 }}>
              {message.text}
            </Alert>
          )}
          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              label="Full Name"
              name="names"
              fullWidth
              margin="normal"
              required
              value={form.names}
              onChange={handleChange}
            />
            <TextField
              label="Username"
              name="username"
              fullWidth
              margin="normal"
              required
              value={form.username}
              onChange={handleChange}
            />
            <TextField
              label="Email"
              name="email"
              type="email"
              fullWidth
              margin="normal"
              required
              value={form.email}
              onChange={handleChange}
            />
            <TextField
              label="Phone Number"
              name="phoneNumber"
              fullWidth
              margin="normal"
              required
              value={form.phoneNumber}
              onChange={handleChange}
            />
            <TextField
              label="Password"
              name="password"
              type="password"
              fullWidth
              margin="normal"
              required
              value={form.password}
              onChange={handleChange}
            />
            <Button
              variant="contained"
              color="primary"
              fullWidth
              size="large"
              type="submit"
              disabled={loading}
              sx={{ mt: 2 }}
            >
              {loading ? <CircularProgress size={26} sx={{ color: "white" }} /> : "Register"}
            </Button>
            <Typography variant="body2" sx={{ mt: 2 }}>
              Already have an account?{" "}
              <a href="/" style={{ color: "rgb(28,174,79)", textDecoration: "none" }}>
                Login
              </a>
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}
