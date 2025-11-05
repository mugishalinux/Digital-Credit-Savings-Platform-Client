import React from "react";
import "./notfound.scss";
import { useNavigate } from "react-router-dom";
import { Button, Box, Typography } from "@mui/material";
import SearchOffIcon from "@mui/icons-material/SearchOff";
import HomeIcon from "@mui/icons-material/Home";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="notfound-page">
      <Box className="notfound-container">
        <SearchOffIcon 
          sx={{ 
            fontSize: 120, 
            color: "rgb(28, 174, 79)",
            opacity: 0.8,
            marginBottom: 3
          }} 
        />
        
        <Typography variant="h1" className="error-code">
          404
        </Typography>
        
        <Typography variant="h5" className="error-title">
          Page Not Found
        </Typography>
        
        <Typography variant="body1" className="error-message">
          Sorry, the page you are looking for doesn't exist or is still under development.
        </Typography>

        <Box className="button-group">
          <Button
            variant="contained"
            startIcon={<HomeIcon />}
            onClick={() => navigate("/dashboard")}
            sx={{
              backgroundColor: "rgb(28, 174, 79)",
              color: "#fff",
              padding: "12px 30px",
              fontSize: "16px",
              textTransform: "none",
              borderRadius: 2,
              "&:hover": {
                backgroundColor: "rgb(24, 150, 68)",
              }
            }}
          >
            Go to Dashboard
          </Button>
          
          <Button
            variant="outlined"
            onClick={() => navigate(-1)}
            sx={{
              borderColor: "rgb(28, 174, 79)",
              color: "rgb(28, 174, 79)",
              padding: "12px 30px",
              fontSize: "16px",
              textTransform: "none",
              borderRadius: 2,
              "&:hover": {
                borderColor: "rgb(24, 150, 68)",
                backgroundColor: "rgba(28, 174, 79, 0.05)",
              }
            }}
          >
            Go Back
          </Button>
        </Box>
      </Box>
    </div>
  );
};

export default NotFound;