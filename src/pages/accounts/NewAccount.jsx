import "./newAccount.scss";
import Sidebar from "../../components/sidebar/Sidebar";
import Navbar from "../../components/navbar/Navbar";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import useAuthUser from "react-auth-kit/hooks/useAuthUser";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import { toast } from "react-toastify";
import {
  TextField,
  Button,
  MenuItem,
  CircularProgress,
  Box,
  Card,
  CardContent,
  Typography,
} from "@mui/material";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";

const NewAccount = () => {
  const navigate = useNavigate();
  const auth = useAuthUser();
  const authHeader = useAuthHeader();
  const isAdmin = (auth?.role || "customer").toLowerCase() === "admin";

  const [loading, setLoading] = useState(false);
  const [accountTypes, setAccountTypes] = useState([]);
  const [formData, setFormData] = useState({
    accountName: "",
    accountTypeId: isAdmin ? "" : 2,
    maximumCredit: "",
    maximumDebit: "",
    accountStatus: "active",
    userId: auth?.userId || "",
  });

  useEffect(() => {
    if (isAdmin) {
      fetchAccountTypes();
    }
  }, [isAdmin]);

  const fetchAccountTypes = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_BASE_URL_FINANCE}/api/v1/account-type/getAllAccountTypes`,
        {
          headers: {
            Authorization: authHeader,
          },
        }
      );
      setAccountTypes(response.data || []);
    } catch (error) {
      toast.error("Failed to fetch account types");
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        ...formData,
        accountTypeId: parseInt(formData.accountTypeId),
        maximumCredit: parseFloat(formData.maximumCredit),
        maximumDebit: parseFloat(formData.maximumDebit),
      };

      const response = await axios.post(
        `${process.env.REACT_APP_API_BASE_URL_FINANCE}/api/v1/account/createAccount`,
        payload,
        {
          headers: {
            Authorization: authHeader,
          },
        }
      );

      toast.success(response.data.message || "Account created successfully!");

      setTimeout(() => {
        navigate("/accounts");
      }, 2000);
    } catch (error) {
      const errorMsg =
        error.response?.data?.message || "Failed to create account";
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="new">
      <Sidebar />
      <div className="newContainer">
        <Navbar />
        <div className="content">
          <Card className="form-card">
            <CardContent>
              <Box display="flex" alignItems="center" mb={3}>
                <AccountBalanceIcon
                  sx={{
                    fontSize: 40,
                    color: "rgb(28, 174, 79)",
                    marginRight: 2,
                  }}
                />
                <Typography variant="h5" fontWeight={600}>
                  Create New Account
                </Typography>
              </Box>

              <form onSubmit={handleSubmit}>
                <TextField
                  fullWidth
                  label="Account Name"
                  name="accountName"
                  value={formData.accountName}
                  onChange={handleChange}
                  required
                  sx={{ marginBottom: 3 }}
                />

                {isAdmin && (
                  <TextField
                    fullWidth
                    select
                    label="Account Type"
                    name="accountTypeId"
                    value={formData.accountTypeId}
                    onChange={handleChange}
                    required
                    sx={{ marginBottom: 3 }}
                  >
                    {accountTypes.map((type) => (
                      <MenuItem key={type.id} value={type.id}>
                        {type.name}
                      </MenuItem>
                    ))}
                  </TextField>
                )}

                <TextField
                  fullWidth
                  label="Maximum Credit"
                  name="maximumCredit"
                  type="number"
                  value={formData.maximumCredit}
                  onChange={handleChange}
                  required
                  sx={{ marginBottom: 3 }}
                />

                <TextField
                  fullWidth
                  label="Maximum Debit"
                  name="maximumDebit"
                  type="number"
                  value={formData.maximumDebit}
                  onChange={handleChange}
                  required
                  sx={{ marginBottom: 3 }}
                />

                <TextField
                  fullWidth
                  select
                  label="Account Status"
                  name="accountStatus"
                  value={formData.accountStatus}
                  onChange={handleChange}
                  sx={{ marginBottom: 3 }}
                >
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="inactive">Inactive</MenuItem>
                  <MenuItem value="suspended">Suspended</MenuItem>
                </TextField>

                <Box display="flex" gap={2}>
                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    disabled={loading}
                    sx={{
                      backgroundColor: "rgb(28, 174, 79)",
                      color: "#fff",
                      padding: "12px",
                      fontSize: "16px",
                      textTransform: "none",
                      "&:hover": {
                        backgroundColor: "rgb(24, 150, 68)",
                      },
                      "&:disabled": {
                        backgroundColor: "rgb(28, 174, 79)",
                        opacity: 0.7,
                      },
                    }}
                  >
                    {loading ? (
                      <>
                        <CircularProgress
                          size={20}
                          sx={{
                            color: "#fff",
                            marginRight: 1
                          }}
                        />
                        Creating...
                      </>
                    ) : (
                      "Create Account"
                    )}
                  </Button>

                  <Button
                    variant="outlined"
                    fullWidth
                    onClick={() => navigate("/accounts")}
                    disabled={loading}
                    sx={{
                      borderColor: "#ccc",
                      color: "#555",
                      padding: "12px",
                      fontSize: "16px",
                      textTransform: "none",
                      "&:hover": {
                        borderColor: "#999",
                        backgroundColor: "#f5f5f5",
                      },
                    }}
                  >
                    Cancel
                  </Button>
                </Box>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default NewAccount;