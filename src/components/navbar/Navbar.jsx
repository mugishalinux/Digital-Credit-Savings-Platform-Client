import "./navbar.scss";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import FullscreenExitOutlinedIcon from "@mui/icons-material/FullscreenExitOutlined";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNone";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import { DarkModeContext } from "../../context/darkModeContext";
import { useContext, useState, useEffect } from "react";
import useAuthUser from "react-auth-kit/hooks/useAuthUser";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import axios from "axios";
import { toast } from "react-toastify";
import {
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Avatar,
  Box,
  Typography,
  CircularProgress,
} from "@mui/material";

const Navbar = ({ onAccountSelect }) => {
  const { dispatch } = useContext(DarkModeContext);
  const auth = useAuthUser();
  const authHeader = useAuthHeader();

  const [accounts, setAccounts] = useState([]);
  const [selectedAccount, setSelectedAccount] = useState("");
  const [loading, setLoading] = useState(false);

  const userRole = (auth?.role || "customer").toLowerCase();
  const isAdmin = userRole === "admin";
  const isCustomerOrCashier = userRole === "customer" || userRole === "cashier";

  useEffect(() => {
    if (isCustomerOrCashier) {
      fetchUserAccounts();
    }
  }, []);

  const fetchUserAccounts = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_BASE_URL_FINANCE}/api/v1/account/accounts-by-userId/${auth?.userId}`,
        {
          headers: {
            Authorization: authHeader,
          },
        }
      );
      const userAccounts = response.data || [];
      setAccounts(userAccounts);

      if (userAccounts.length > 0) {
        setSelectedAccount(userAccounts[0].id);
        if (onAccountSelect) {
          onAccountSelect(userAccounts[0]);
        }
      }
    } catch (error) {
      console.error("Failed to fetch accounts:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAccountChange = (event) => {
    const accountId = event.target.value;
    setSelectedAccount(accountId);

    const account = accounts.find((acc) => acc.id === accountId);
    if (account && onAccountSelect) {
      onAccountSelect(account);
    }
  };

  return (
    <div className="navbar">
      <div className="wrapper">
        {isCustomerOrCashier && (
          <div className="account-selector">
            {loading ? (
              <CircularProgress size={24} sx={{ color: "rgb(28, 174, 79)" }} />
            ) : (
              <FormControl fullWidth size="small">
                <InputLabel sx={{ color: "rgb(28, 174, 79)" }}>
                  Select Account
                </InputLabel>
                <Select
                  value={selectedAccount}
                  onChange={handleAccountChange}
                  label="Select Account"
                  sx={{
                    minWidth: 250,
                    "& .MuiOutlinedInput-notchedOutline": {
                      borderColor: "rgb(28, 174, 79)",
                    },
                    "&:hover .MuiOutlinedInput-notchedOutline": {
                      borderColor: "rgb(24, 150, 68)",
                    },
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                      borderColor: "rgb(28, 174, 79)",
                    },
                  }}
                >
                  {accounts.map((account) => (
                    <MenuItem key={account.id} value={account.id}>
                      <Box display="flex" alignItems="center" gap={1}>
                        <AccountBalanceIcon
                          sx={{ color: "rgb(28, 174, 79)", fontSize: 20 }}
                        />
                        <Box>
                          <Typography variant="body2" fontWeight={600}>
                            {account.accountName}
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            {account.accountNumber} • Balance: $
                            {parseFloat(account.currentBalance).toLocaleString()}
                          </Typography>
                        </Box>
                      </Box>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
          </div>
        )}

        {isAdmin && (
          <div className="page-title">
            <Typography variant="h6" fontWeight={600} color="#555">
              Admin Dashboard
            </Typography>
          </div>
        )}

        <div className="items">
          <div className="item">
            <DarkModeOutlinedIcon
              className="icon"
              onClick={() => dispatch({ type: "TOGGLE" })}
            />
          </div>
          <div className="item">
            <FullscreenExitOutlinedIcon className="icon" />
          </div>
          <div className="item">
            <NotificationsNoneOutlinedIcon className="icon" />
            <div className="counter">1</div>
          </div>

          <div className="item">
            <Avatar
              sx={{
                width: 35,
                height: 35,
                backgroundColor: "rgb(28, 174, 79)",
                color: "#fff",
                fontSize: "16px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {auth?.name?.charAt(0)?.toUpperCase() || "U"}
            </Avatar>
            <Typography
              variant="body2"
              sx={{
                marginLeft: 1,
                fontWeight: 500,
                color: "#555",
              }}
            >
              {auth?.name || "User"}
            </Typography>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;