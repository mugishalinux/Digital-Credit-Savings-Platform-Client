import React, { useState } from "react";
import "./Otp.scss";
import useSignIn from "react-auth-kit/hooks/useSignIn";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { TextField, Button, CircularProgress, Box, Typography } from "@mui/material";
import { LockClock } from "@mui/icons-material";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL 

const VerifyOtp = () => {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const signIn = useSignIn();
  const navigate = useNavigate();
  const username = sessionStorage.getItem("pendingUsername");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        `${API_BASE_URL}/api/v1/users/confirm-login-otp`,
        { otp }
      );

      const { userId, names, access_token, role } = res.data;

      console.log("Backend response:", res.data);

      // Sign in with react-auth-kit
      const success = signIn({
        auth: {
          token: access_token,
          type: "Bearer",
        },
        userState: {
          userId: userId,
          name: names,
          username: username,
          role: role || "customer",
        },
      });

      if (success) {
        toast.success("Login successful! Redirecting...", {
          position: "top-right",
          autoClose: 2000,
        });

        sessionStorage.removeItem("pendingUsername");

        setTimeout(() => {
          const userRole = (role || "customer").toLowerCase();

          if (userRole === "admin") {
            navigate("/admin/dashboard");
          } else if (userRole === "cashier") {
            navigate("/cashier/dashboard");
          } else {
            navigate("/dashboard");
          }
        }, 2000);
      } else {
        toast.error("Authentication failed, please try again.");
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || "Invalid OTP!";
      toast.error(errorMessage, {
        position: "top-right",
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    toast.info("Resend OTP feature coming soon!", {
      position: "top-right",
      autoClose: 2000,
    });
  };

  return (
    <div className="otp-page">
      <ToastContainer />
      <div className="otp-container">
        <Box display="flex" justifyContent="center" mb={2}>
          <LockClock sx={{ fontSize: 60, color: "rgb(28, 174, 79)" }} />
        </Box>

        <h2>Verify OTP 🔐</h2>
        <p>Enter the 6-digit code sent to your email</p>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="OTP Code"
            variant="outlined"
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
            required
            inputProps={{
              maxLength: 6,
              style: { textAlign: "center", fontSize: "24px", letterSpacing: "10px" },
            }}
            sx={{
              marginBottom: "20px",
              "& .MuiOutlinedInput-root": {
                "&:hover fieldset": {
                  borderColor: "rgb(28, 174, 79)",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "rgb(28, 174, 79)",
                },
              },
              "& .MuiInputLabel-root.Mui-focused": {
                color: "rgb(28, 174, 79)",
              },
            }}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={loading || otp.length !== 6}
            sx={{
              background: "rgb(28, 174, 79)",
              color: "#fff",
              padding: "12px",
              fontSize: "16px",
              textTransform: "none",
              marginBottom: "15px",
              "&:hover": {
                background: "rgb(24, 150, 68)",
              },
              "&:disabled": {
                background: "#ccc",
              },
            }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : "Verify OTP"}
          </Button>
        </form>

        <div className="footer-links">
          <Typography variant="body2" color="textSecondary">
            Didn't receive the code?{" "}
            <span onClick={handleResendOtp} style={{ color: "rgb(28, 174, 79)", cursor: "pointer", fontWeight: "600" }}>
              Resend OTP
            </span>
          </Typography>
          <Typography variant="body2" sx={{ mt: 2 }}>
            <span onClick={() => navigate("/login")} style={{ color: "rgb(28, 174, 79)", cursor: "pointer" }}>
              ← Back to Login
            </span>
          </Typography>
        </div>
      </div>
    </div>
  );
};

export default VerifyOtp;