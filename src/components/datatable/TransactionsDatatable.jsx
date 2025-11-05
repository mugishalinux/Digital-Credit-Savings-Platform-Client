import "./datatable.scss";
import { DataGrid } from "@mui/x-data-grid";
import { transactionColumns } from "../../datatablesource";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import useAuthUser from "react-auth-kit/hooks/useAuthUser";
import { toast } from "react-toastify";
import { CircularProgress, Box, TextField, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL_FINANCE;

const TransactionsDatatable = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [searchText, setSearchText] = useState("");
  const authHeader = useAuthHeader();
  const auth = useAuthUser();

  const userRole = (auth?.role || "customer").toLowerCase();
  const isAdmin = userRole === "admin";
  const isCustomerOrCashier = userRole === "customer" || userRole === "cashier";

  useEffect(() => {
    fetchTransactions();
  }, [page, pageSize]);

  useEffect(() => {
    handleSearch();
  }, [searchText, data]);

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      let response;

      if (isAdmin) {
        response = await axios.get(`${API_BASE_URL}/api/v1/transactions`, {
          params: {
            pageNumber: page + 1,
            pageSize,
          },
          headers: {
            Authorization: authHeader,
          },
        });

        setData(response.data.list || []);
        setFilteredData(response.data.list || []);
        setTotal(response.data.total || 0);
      } else if (isCustomerOrCashier) {
        response = await axios.get(
          `${API_BASE_URL}/api/v1/transactions/users/${auth?.userId}`,
          {
            headers: {
              Authorization: authHeader,
            },
          }
        );

        const transactions = response.data || [];
        setData(transactions);
        setFilteredData(transactions);
        setTotal(transactions.length);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch transactions");
      console.error("Fetch transactions error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    if (!searchText.trim()) {
      setFilteredData(data);
      setTotal(data.length);
      return;
    }

    const searchLower = searchText.toLowerCase();
    const filtered = data.filter((transaction) => {
      return (
        transaction.referenceNumber?.toLowerCase().includes(searchLower) ||
        transaction.transactionType?.name?.toLowerCase().includes(searchLower) ||
        transaction.debitedAccount?.accountNumber?.toLowerCase().includes(searchLower) ||
        transaction.creditAccount?.accountNumber?.toLowerCase().includes(searchLower) ||
        transaction.amount?.toString().includes(searchLower) ||
        transaction.transactionStatus?.toLowerCase().includes(searchLower)
      );
    });

    setFilteredData(filtered);
    setTotal(filtered.length);
    setPage(0);
  };

  const handleViewTransaction = (transaction) => {
    navigate(`/transactions/${transaction.id}`, {
      state: { transaction }
    });
  };

  const actionColumn = [
    {
      field: "action",
      headerName: "Action",
      width: 150,
      renderCell: (params) => {
        return (
          <div className="cellAction">
            <div
              className="viewButton"
              onClick={() => handleViewTransaction(params.row)}
              style={{ cursor: "pointer" }}
            >
              View
            </div>
          </div>
        );
      },
    },
  ];

  if (loading && data.length === 0) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="400px"
      >
        <CircularProgress sx={{ color: "rgb(28, 174, 79)" }} />
      </Box>
    );
  }

  return (
    <div className="datatable">
      <div className="datatableTitle">
        <span>{isAdmin ? "All Transactions" : "My Transactions"}</span>
        <Link to="/transactions/new" className="link">
          New Transaction
        </Link>
      </div>

      {isCustomerOrCashier && (
        <Box mb={2}>
          <TextField
            fullWidth
            placeholder="Search transactions..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            size="small"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "rgb(28, 174, 79)" }} />
                </InputAdornment>
              ),
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                "& fieldset": {
                  borderColor: "rgb(28, 174, 79)",
                },
                "&:hover fieldset": {
                  borderColor: "rgb(24, 150, 68)",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "rgb(28, 174, 79)",
                },
              },
            }}
          />
        </Box>
      )}

      <DataGrid
        className="datagrid"
        rows={filteredData}
        columns={transactionColumns.concat(actionColumn)}
        pageSize={pageSize}
        onPageSizeChange={(newPageSize) => setPageSize(newPageSize)}
        rowsPerPageOptions={[5, 10, 20, 50]}
        page={page}
        onPageChange={(newPage) => setPage(newPage)}
        rowCount={total}
        paginationMode={isAdmin ? "server" : "client"}
        loading={loading}
        checkboxSelection={isAdmin}
        disableSelectionOnClick
      />
    </div>
  );
};

export default TransactionsDatatable;