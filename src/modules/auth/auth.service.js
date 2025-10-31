import {
  registerUser,
  requestLoginOtp,
  confirmLoginOtp,
  requestPasswordResetOtp,
  confirmPasswordReset,
  logoutUser,
} from "../api/userService";


export const handleRegister = async (formData) => {
  try {
    const res = await registerUser(formData);
    return { success: true, message: res.data.message };
  } catch (err) {
    const errorMsg = err.response?.data?.message || "Registration failed";
    return { success: false, message: errorMsg };
  }
};


export const handleRequestLoginOtp = async (credentials) => {
  try {
    const res = await requestLoginOtp(credentials);
    return { success: true, message: res.data.message };
  } catch (err) {
    const errorMsg = err.response?.data?.message || "Invalid credentials";
    return { success: false, message: errorMsg };
  }
};


export const handleConfirmLoginOtp = async (otp) => {
  try {
    const res = await confirmLoginOtp({ otp });
    const { access_token, names, userId } = res.data;
    return {
      success: true,
      token: access_token,
      names,
      userId,
      message: "Login successful",
    };
  } catch (err) {
    const errorMsg = err.response?.data?.message || "Invalid OTP";
    return { success: false, message: errorMsg };
  }
};

export const handleRequestPasswordResetOtp = async (username) => {
  try {
    const res = await requestPasswordResetOtp(username);
    return { success: true, message: res.data.message };
  } catch (err) {
    const errorMsg = err.response?.data?.message || "Request failed";
    return { success: false, message: errorMsg };
  }
};


export const handleConfirmPasswordReset = async (formData) => {
  try {
    const res = await confirmPasswordReset(formData);
    return { success: true, message: res.data.message };
  } catch (err) {
    const errorMsg =
      err.response?.data?.message ||
      "Password must contain uppercase, lowercase, number, and special character";
    return { success: false, message: errorMsg };
  }
};


export const handleLogout = async (token) => {
  try {
    await logoutUser(token);
    return { success: true };
  } catch (err) {
    console.error("Logout error:", err);
    return { success: false };
  }
};
