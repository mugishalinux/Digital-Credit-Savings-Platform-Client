import "./featured.scss";
import FilterListIcon from "@mui/icons-material/FilterList";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import KeyboardArrowUpOutlinedIcon from "@mui/icons-material/KeyboardArrowUpOutlined";
import { useState, useEffect } from "react";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import axios from "axios";
import {
  Menu,
  MenuItem,
  IconButton,
  CircularProgress,
  Box,
  Chip,
} from "@mui/material";

const Featured = ({ role, accountNumber }) => {
  const [data, setData] = useState({
    totalAmount: 0,
    percentage: 0,
    target: 50000,
    lastWeek: 0,
    lastMonth: 0,
  });
  const [transactionTypes, setTransactionTypes] = useState([]);
  const [selectedTransactionType, setSelectedTransactionType] = useState("");
  const [loading, setLoading] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const authHeader = useAuthHeader();

  useEffect(() => {
    if (role !== "admin") {
      fetchTransactionTypes();
    }
  }, [role]);

  useEffect(() => {
    if (accountNumber && role !== "admin" && selectedTransactionType) {
      fetchAccountData();
    } else if (role === "admin") {
      fetchAdminData();
    }
  }, [accountNumber, role, selectedTransactionType]);

  const fetchTransactionTypes = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_BASE_URL_FINANCE}/api/v1/transaction-type/getAllTransactionTypes`,
        {
          headers: { Authorization: authHeader },
        }
      );

      const types = response.data || [];
      setTransactionTypes(types);

      if (types.length > 0) {
        setSelectedTransactionType(types[0].id);
      }
    } catch (error) {
      console.error("Failed to fetch transaction types:", error);
    }
  };

  const fetchAccountData = async () => {
    if (!accountNumber) return;

    setLoading(true);
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_BASE_URL_FINANCE}/api/v1/account/monthly-data/${selectedTransactionType}`,
        {
          headers: { Authorization: authHeader },
          params: { accountNumber },
        }
      );

      const monthlyData = response.data.data.data || [];
      const totalAmount = monthlyData.reduce((sum, month) => sum + month.Total, 0);
      const target = 50000;
      const percentage = Math.min((totalAmount / target) * 100, 100);

      setData({
        totalAmount,
        percentage: percentage.toFixed(0),
        target,
        lastWeek: totalAmount * 0.2,
        lastMonth: totalAmount * 0.5,
      });
    } catch (error) {
      console.error("Failed to fetch featured data:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_BASE_URL_FINANCE}/api/v1/account/admin/dashboard-summary`,
        {
          headers: { Authorization: authHeader },
        }
      );

      const totalAmount = response.data.data.totalTransactionAmount || 0;
      const target = 1000000;
      const percentage = Math.min((totalAmount / target) * 100, 100);

      setData({
        totalAmount,
        percentage: percentage.toFixed(0),
        target,
        lastWeek: totalAmount * 0.15,
        lastMonth: totalAmount * 0.45,
      });
    } catch (error) {
      console.error("Failed to fetch admin data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleTransactionTypeSelect = (typeId) => {
    setSelectedTransactionType(typeId);
    handleMenuClose();
  };

  const getSelectedTypeName = () => {
    const selectedType = transactionTypes.find(
      (type) => type.id === selectedTransactionType
    );
    return selectedType?.name || "Transaction";
  };

  if (loading && data.totalAmount === 0) {
    return (
      <div className="featured">
        <Box display="flex" justifyContent="center" alignItems="center" height="100%">
          <CircularProgress sx={{ color: "rgb(28, 174, 79)" }} />
        </Box>
      </div>
    );
  }

  return (
    <div className="featured">
      <div className="top">
        <h1 className="title">
          {role === "admin" ? "Total Transaction Volume" : "Transaction Summary"}
        </h1>
        {role !== "admin" && transactionTypes.length > 0 && (
          <>
            <Chip
              label={getSelectedTypeName()}
              size="small"
              sx={{
                backgroundColor: "rgba(28, 174, 79, 0.1)",
                color: "rgb(28, 174, 79)",
                fontWeight: 600,
                fontSize: 11,
              }}
            />
            <IconButton onClick={handleMenuOpen} size="small">
              <FilterListIcon fontSize="small" sx={{ color: "rgb(28, 174, 79)" }} />
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
            >
              {transactionTypes.map((type) => (
                <MenuItem
                  key={type.id}
                  onClick={() => handleTransactionTypeSelect(type.id)}
                  selected={type.id === selectedTransactionType}
                  sx={{
                    "&.Mui-selected": {
                      backgroundColor: "rgba(28, 174, 79, 0.1)",
                    },
                  }}
                >
                  {type.name}
                </MenuItem>
              ))}
            </Menu>
          </>
        )}
      </div>
      <div className="bottom">
        <div className="featuredChart">
          <CircularProgressbar
            value={data.percentage}
            text={`${data.percentage}%`}
            strokeWidth={5}
            styles={buildStyles({
              pathColor: "rgb(28, 174, 79)",
              textColor: "rgb(28, 174, 79)",
              trailColor: "#d6d6d6",
            })}
          />
        </div>
        <p className="title">
          {role === "admin"
            ? "Total transactions made"
            : `Total ${getSelectedTypeName().toLowerCase()} (Last 6 Months)`}
        </p>
        <p className="amount">${data.totalAmount.toLocaleString()}</p>
        <p className="desc">
          Processing transactions. Recent transactions may not be included.
        </p>
        <div className="summary">
          <div className="item">
            <div className="itemTitle">Target</div>
            <div className="itemResult positive">
              <KeyboardArrowUpOutlinedIcon fontSize="small" />
              <div className="resultAmount">${(data.target / 1000).toFixed(1)}k</div>
            </div>
          </div>
          <div className="item">
            <div className="itemTitle">Last Week</div>
            <div className="itemResult positive">
              <KeyboardArrowUpOutlinedIcon fontSize="small" />
              <div className="resultAmount">${(data.lastWeek / 1000).toFixed(1)}k</div>
            </div>
          </div>
          <div className="item">
            <div className="itemTitle">Last Month</div>
            <div className="itemResult positive">
              <KeyboardArrowUpOutlinedIcon fontSize="small" />
              <div className="resultAmount">${(data.lastMonth / 1000).toFixed(1)}k</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Featured;