import "./datatable.scss";
import { DataGrid } from "@mui/x-data-grid";
import { accountColumns } from "../../datatablesource";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import useAuthUser from "react-auth-kit/hooks/useAuthUser";
import { toast } from "react-toastify";
import { CircularProgress, Box } from "@mui/material";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL_FINANCE;

const AccountsDatatable = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const authHeader = useAuthHeader();
  const auth = useAuthUser();

  const userRole = (auth?.role || "customer").toLowerCase();
  const isAdmin = userRole === "admin";
  const isCustomerOrCashier = userRole === "customer" || userRole === "cashier";

  useEffect(() => {
    fetchAccounts();
  }, [page, pageSize]);

  const fetchAccounts = async () => {
    setLoading(true);
    try {
      let response;

      if (isAdmin) {
        response = await axios.get(`${API_BASE_URL}/api/v1/account`, {
          params: {
            pageNumber: page + 1,
            pageSize,
            search: ""
          },
          headers: {
            Authorization: authHeader,
          },
        });

        setData(response.data.list || []);
        setTotal(response.data.total || 0);
      } else if (isCustomerOrCashier) {
        response = await axios.get(
          `${API_BASE_URL}/api/v1/account/accounts-by-userId/${auth?.userId}`,
          {
            headers: {
              Authorization: authHeader,
            },
          }
        );

        const accounts = response.data || [];
        setData(accounts);
        setTotal(accounts.length);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch accounts");
      console.error("Fetch accounts error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!isAdmin) {
      toast.error("Only admins can delete accounts");
      return;
    }

    if (window.confirm("Are you sure you want to delete this account?")) {
      try {
        await axios.delete(`${API_BASE_URL}/api/v1/account/${id}`, {
          headers: {
            Authorization: authHeader,
          },
        });
        toast.success("Account deleted successfully");
        fetchAccounts();
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to delete account");
      }
    }
  };

  const actionColumn = [
    {
      field: "action",
      headerName: "Action",
      width: 200,
      renderCell: (params) => {
        return (
          <div className="cellAction">

            {isAdmin && (
              <div
                className="deleteButton"
                onClick={() => handleDelete(params.row.id)}
              >
                Delete
              </div>
            )}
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
        <span>
          {isAdmin ? "All Accounts" : "My Accounts"}
        </span>
        <Link to="/accounts/new" className="link">
          Add New Account
        </Link>
      </div>
      <DataGrid
        className="datagrid"
        rows={data}
        columns={accountColumns.concat(actionColumn)}
        pageSize={pageSize}
        onPageSizeChange={(newPageSize) => setPageSize(newPageSize)}
        rowsPerPageOptions={[5, 10, 20]}
        page={page}
        onPageChange={(newPage) => setPage(newPage)}
        rowCount={total}
        paginationMode={isAdmin ? "server" : "client"}
        loading={loading}
        checkboxSelection
        disableSelectionOnClick
      />
    </div>
  );
};

export default AccountsDatatable;