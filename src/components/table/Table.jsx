import "./table.scss";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { useState, useEffect } from "react";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import axios from "axios";
import { CircularProgress, Box } from "@mui/material";
import { format } from "date-fns";

const List = ({ role, accountNumber }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const authHeader = useAuthHeader();

  useEffect(() => {
    if (role === "admin" || accountNumber) {
      fetchTransactions();
    }
  }, [role, accountNumber]);

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      let response;

      if (role === "admin") {
        // Admin: Get last 5 transactions overall
        response = await axios.get(
          `${process.env.REACT_APP_API_BASE_URL_FINANCE}/api/v1/transactions`,
          {
            headers: { Authorization: authHeader },
            params: { limit: 5 },
          }
        );
        // Assuming backend returns array directly or in response.data
        setTransactions(response.data.slice(0, 5) || []);
      } else if (accountNumber) {
        // Customer: Get last 5 transactions for specific account
        response = await axios.get(
          `${process.env.REACT_APP_API_BASE_URL_FINANCE}/api/v1/account/recent-transactions/${accountNumber}`,
          {
            headers: { Authorization: authHeader },
          }
        );
        setTransactions(response.data.data.transactions || []);
      }
    } catch (error) {
      console.error("Failed to fetch transactions:", error);
      setTransactions([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" p={4}>
        <CircularProgress sx={{ color: "rgb(28, 174, 79)" }} />
      </Box>
    );
  }

  if (!accountNumber && role !== "admin") {
    return (
      <Box p={4} textAlign="center" color="gray">
        Please select an account to view transactions
      </Box>
    );
  }

  return (
    <TableContainer component={Paper} className="table">
      <Table sx={{ minWidth: 650 }} aria-label="transactions table">
        <TableHead>
          <TableRow>
            <TableCell className="tableCell">Reference</TableCell>
            <TableCell className="tableCell">Type</TableCell>
            <TableCell className="tableCell">From Account</TableCell>
            <TableCell className="tableCell">To Account</TableCell>
            <TableCell className="tableCell">Date</TableCell>
            <TableCell className="tableCell">Amount</TableCell>
            <TableCell className="tableCell">Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {transactions.map((row) => (
            <TableRow key={row.id}>
              <TableCell className="tableCell">{row.referenceNumber}</TableCell>
              <TableCell className="tableCell">
                <span className={`type ${row.type}`}>{row.transactionType}</span>
              </TableCell>
              <TableCell className="tableCell">{row.fromAccount}</TableCell>
              <TableCell className="tableCell">{row.toAccount}</TableCell>
              <TableCell className="tableCell">
                {format(new Date(row.date), "MMM dd, yyyy")}
              </TableCell>
              <TableCell className="tableCell">
                <span
                  style={{
                    color: row.type === "CREDIT" ? "rgb(28, 174, 79)" : "#ff5722",
                    fontWeight: 600,
                  }}
                >
                  {row.type === "CREDIT" ? "+" : "-"}${row.amount.toLocaleString()}
                </span>
              </TableCell>
              <TableCell className="tableCell">
                <span className={`status ${row.status}`}>{row.status}</span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default List;