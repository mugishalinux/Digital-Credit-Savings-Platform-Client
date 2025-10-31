// src/api/userService.js
import axios from "axios";

const API_BASE_URL = "http://localhost:7071/api/v1/users";

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
        Accept: "*/*",
    },
});

// REGISTER
export const registerUser = async (data) => {
    return api.post("/register", data);
};

// LOGIN (request OTP)
export const requestLoginOtp = async (data) => {
    return api.post("/request-login-otp", data);
};

// CONFIRM LOGIN OTP
export const confirmLoginOtp = async (data) => {
    return api.post("/confirm-login-otp", data);
};

// FORGOT PASSWORD (request OTP)
export const requestPasswordResetOtp = async (username) => {
    return api.post(`/forget-password-request-otp/${username}`);
};

// CONFIRM PASSWORD RESET
export const confirmPasswordReset = async (data) => {
    return api.post("/confirm-password-reset-otp", data);
};

// LOGOUT
export const logoutUser = async (token) => {
    return api.post("/logout", {}, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
};
