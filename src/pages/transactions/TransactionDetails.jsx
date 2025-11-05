import "./transactionDetails.scss";
import Sidebar from "../../components/sidebar/Sidebar";
import Navbar from "../../components/navbar/Navbar";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Divider,
  Grid,
  Button,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import PersonIcon from "@mui/icons-material/Person";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PendingIcon from "@mui/icons-material/Pending";
import CancelIcon from "@mui/icons-material/Cancel";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import { format } from "date-fns";

const TransactionDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const transaction = location.state?.transaction;

  if (!transaction) {
    return (
      <div className="transactionDetails">
        <Sidebar />
        <div className="transactionDetailsContainer">
          <Navbar />
          <Box p={4} textAlign="center">
            <Typography variant="h5" color="error">
              Transaction not found
            </Typography>
            <Button
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate("/transactions")}
              sx={{ mt: 2, color: "rgb(28, 174, 79)" }}
            >
              Back to Transactions
            </Button>
          </Box>
        </div>
      </div>
    );
  }

  const isDeposit = transaction.transactionType?.transactionTypeCode === 100;
  const isWithdrawal = transaction.transactionType?.transactionTypeCode === 101;

  const transactionTypeColor = isDeposit
    ? "rgb(28, 174, 79)"
    : isWithdrawal
    ? "#f44336"
    : "gray";

  const getStatusIcon = (status) => {
    switch (status?.toUpperCase()) {
      case "SUCCESS":
        return <CheckCircleIcon sx={{ color: "rgb(28, 174, 79)" }} />;
      case "PENDING":
        return <PendingIcon sx={{ color: "#ff9800" }} />;
      case "FAILED":
        return <CancelIcon sx={{ color: "#f44336" }} />;
      default:
        return <PendingIcon sx={{ color: "gray" }} />;
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toUpperCase()) {
      case "SUCCESS":
        return {
          backgroundColor: "rgba(28, 174, 79, 0.1)",
          color: "rgb(28, 174, 79)",
        };
      case "PENDING":
        return {
          backgroundColor: "rgba(255, 152, 0, 0.1)",
          color: "#ff9800",
        };
      case "FAILED":
        return {
          backgroundColor: "rgba(244, 67, 54, 0.1)",
          color: "#f44336",
        };
      default:
        return {
          backgroundColor: "rgba(128, 128, 128, 0.1)",
          color: "gray",
        };
    }
  };

  return (
    <div className="transactionDetails">
      <Sidebar />
      <div className="transactionDetailsContainer">
        <Navbar />
        <div className="content">
          {/* Header */}
          <Box display="flex" alignItems="center" mb={3}>
            <Button
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate("/transactions")}
              sx={{
                color: "rgb(28, 174, 79)",
                "&:hover": { backgroundColor: "rgba(28, 174, 79, 0.1)" },
              }}
            >
              Back
            </Button>
          </Box>

          {/* Transaction Header Card */}
          <Card className="header-card" sx={{ mb: 3 }}>
            <CardContent>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                flexWrap="wrap"
              >
                <Box display="flex" alignItems="center" gap={2}>
                  <ReceiptLongIcon
                    sx={{ fontSize: 40, color: transactionTypeColor }}
                  />
                  <Box>
                    <Typography variant="h5" fontWeight={600}>
                      Transaction Details
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Reference: {transaction.referenceNumber}
                    </Typography>
                  </Box>
                </Box>
                <Box display="flex" alignItems="center" gap={1}>
                  {getStatusIcon(transaction.transactionStatus)}
                  <Chip
                    label={transaction.transactionStatus}
                    sx={{
                      ...getStatusColor(transaction.transactionStatus),
                      fontWeight: 600,
                      fontSize: 14,
                    }}
                  />
                </Box>
              </Box>
            </CardContent>
          </Card>

          <Grid container spacing={3}>
            {/* Transaction Information */}
            <Grid item xs={12} md={6}>
              <Card className="info-card">
                <CardContent>
                  <Box display="flex" alignItems="center" gap={1} mb={2}>
                    {isDeposit ? (
                      <TrendingUpIcon sx={{ color: transactionTypeColor }} />
                    ) : isWithdrawal ? (
                      <TrendingDownIcon sx={{ color: transactionTypeColor }} />
                    ) : (
                      <ReceiptLongIcon sx={{ color: transactionTypeColor }} />
                    )}
                    <Typography
                      variant="h6"
                      fontWeight={600}
                      color={transactionTypeColor}
                    >
                      Transaction Information
                    </Typography>
                  </Box>
                  <Divider sx={{ mb: 2 }} />

                  <Box className="info-row">
                    <Typography className="label">Transaction ID:</Typography>
                    <Typography className="value">#{transaction.id}</Typography>
                  </Box>

                  <Box className="info-row">
                    <Typography className="label">
                      Transaction Type:
                    </Typography>
                    <Chip
                      label={transaction.transactionType?.name}
                      size="small"
                      icon={
                        isDeposit ? (
                          <TrendingUpIcon />
                        ) : isWithdrawal ? (
                          <TrendingDownIcon />
                        ) : null
                      }
                      sx={{
                        backgroundColor: `${transactionTypeColor}15`,
                        color: transactionTypeColor,
                        fontWeight: 600,
                        "& .MuiChip-icon": {
                          color: transactionTypeColor,
                        },
                      }}
                    />
                  </Box>

                  <Box className="info-row">
                    <Typography className="label">Amount:</Typography>
                    <Typography
                      className="value"
                      sx={{
                        fontSize: 28,
                        fontWeight: 700,
                        color: transactionTypeColor,
                      }}
                    >
                      {isWithdrawal ? "-" : "+"}$
                      {parseFloat(transaction.amount).toLocaleString()}
                    </Typography>
                  </Box>

                  <Box className="info-row">
                    <Typography className="label">Channel:</Typography>
                    <Typography className="value">
                      {transaction.channelType || "N/A"}
                    </Typography>
                  </Box>

                  <Box className="info-row">
                    <CalendarTodayIcon
                      sx={{ fontSize: 18, color: "gray", mr: 1 }}
                    />
                    <Typography className="label">Date:</Typography>
                    <Typography className="value">
                      {format(new Date(transaction.created_at), "PPpp")}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            {/* Account Information */}
            <Grid item xs={12} md={6}>
              <Card className="info-card">
                <CardContent>
                  <Typography
                    variant="h6"
                    fontWeight={600}
                    mb={2}
                    color={transactionTypeColor}
                  >
                    <SwapHorizIcon sx={{ mr: 1, verticalAlign: "middle" }} />
                    Account Transfer
                  </Typography>
                  <Divider sx={{ mb: 2 }} />

                  {/* From Account */}
                  <Box className="account-box from-account" mb={2}>
                    <Typography
                      variant="subtitle2"
                      color="textSecondary"
                      mb={1}
                      fontWeight={600}
                    >
                      FROM ACCOUNT (DEBITED)
                    </Typography>
                    <Box display="flex" alignItems="center" gap={1} mb={1}>
                      <AccountBalanceIcon sx={{ color: "#f44336" }} />
                      <Typography fontWeight={600} fontSize={16}>
                        {transaction.debitedAccount?.accountName}
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="textSecondary">
                      <strong>Account Number:</strong>{" "}
                      {transaction.debitedAccount?.accountNumber}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      <strong>Account Type:</strong>{" "}
                      {transaction.debitedAccount?.accountType?.name ||
                        "N/A"}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ mt: 1, fontWeight: 600 }}
                    >
                      Current Balance: $
                      {parseFloat(
                        transaction.debitedAccount?.currentBalance || 0
                      ).toLocaleString()}
                    </Typography>
                  </Box>

                  <Box display="flex" justifyContent="center" my={2}>
                    <SwapHorizIcon
                      sx={{ fontSize: 36, color: transactionTypeColor }}
                    />
                  </Box>

                  {/* To Account */}
                  <Box className="account-box to-account">
                    <Typography
                      variant="subtitle2"
                      color="textSecondary"
                      mb={1}
                      fontWeight={600}
                    >
                      TO ACCOUNT (CREDITED)
                    </Typography>
                    <Box display="flex" alignItems="center" gap={1} mb={1}>
                      <AccountBalanceIcon
                        sx={{ color: "rgb(28, 174, 79)" }}
                      />
                      <Typography fontWeight={600} fontSize={16}>
                        {transaction.creditAccount?.accountName}
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="textSecondary">
                      <strong>Account Number:</strong>{" "}
                      {transaction.creditAccount?.accountNumber}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      <strong>Account Type:</strong>{" "}
                      {transaction.creditAccount?.accountType?.name ||
                        "N/A"}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ mt: 1, fontWeight: 600 }}
                    >
                      Current Balance: $
                      {parseFloat(
                        transaction.creditAccount?.currentBalance || 0
                      ).toLocaleString()}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            {/* Additional Details */}
            <Grid item xs={12}>
              <Card className="info-card">
                <CardContent>
                  <Typography
                    variant="h6"
                    fontWeight={600}
                    mb={2}
                    color={transactionTypeColor}
                  >
                    Additional Details
                  </Typography>
                  <Divider sx={{ mb: 2 }} />

                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6} md={3}>
                      <Box className="detail-box">
                        <PersonIcon sx={{ color: "gray", mb: 1 }} />
                        <Typography variant="caption" color="textSecondary">
                          Requested By
                        </Typography>
                        <Typography variant="body2" fontWeight={600}>
                          {transaction.requestedBy || "N/A"}
                        </Typography>
                      </Box>
                    </Grid>

                    <Grid item xs={12} sm={6} md={3}>
                      <Box className="detail-box">
                        <PersonIcon sx={{ color: "gray", mb: 1 }} />
                        <Typography variant="caption" color="textSecondary">
                          Approved By
                        </Typography>
                        <Typography variant="body2" fontWeight={600}>
                          {transaction.approvedBy || "N/A"}
                        </Typography>
                      </Box>
                    </Grid>

                    <Grid item xs={12} sm={6} md={3}>
                      <Box className="detail-box">
                        <CalendarTodayIcon sx={{ color: "gray", mb: 1 }} />
                        <Typography variant="caption" color="textSecondary">
                          Created At
                        </Typography>
                        <Typography variant="body2" fontWeight={600}>
                          {format(new Date(transaction.created_at), "PP")}
                        </Typography>
                        <Typography variant="caption" color="textSecondary">
                          {format(new Date(transaction.created_at), "p")}
                        </Typography>
                      </Box>
                    </Grid>

                    <Grid item xs={12} sm={6} md={3}>
                      <Box className="detail-box">
                        <CalendarTodayIcon sx={{ color: "gray", mb: 1 }} />
                        <Typography variant="caption" color="textSecondary">
                          Updated At
                        </Typography>
                        <Typography variant="body2" fontWeight={600}>
                          {format(new Date(transaction.updated_at), "PP")}
                        </Typography>
                        <Typography variant="caption" color="textSecondary">
                          {format(new Date(transaction.updated_at), "p")}
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </div>
      </div>
    </div>
  );
};

export default TransactionDetails;