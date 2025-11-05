import React from "react";
import { 
  Dialog, 
  DialogActions, 
  DialogContent, 
  DialogContentText, 
  DialogTitle, 
  Button,
  Box 
} from "@mui/material";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import "./logoutDialog.scss";

const LogoutDialog = ({ open, onClose, onConfirm, userName }) => {
  return (
    <Dialog 
      open={open} 
      onClose={onClose}
      PaperProps={{
        className: "logout-dialog-paper"
      }}
    >
      <DialogTitle className="logout-dialog-title">
        Confirm Logout
      </DialogTitle>
      
      <DialogContent className="logout-dialog-content">
        <Box className="logout-icon-container">
          <ExitToAppIcon className="logout-icon" />
        </Box>
        <DialogContentText className="logout-dialog-text">
          Are you sure you want to logout,{" "}
          <strong className="user-name-highlight">
            {userName || "User"}
          </strong>
          ?
        </DialogContentText>
      </DialogContent>
      
      <DialogActions className="logout-dialog-actions">
        <Button 
          onClick={onClose}
          variant="outlined"
          className="cancel-button"
        >
          Cancel
        </Button>
        <Button 
          onClick={onConfirm}
          variant="contained"
          className="logout-button"
        >
          Logout
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default LogoutDialog;