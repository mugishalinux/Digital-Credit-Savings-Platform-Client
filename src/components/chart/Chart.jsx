import "./chart.scss";
import {
  AreaChart,
  Area,
  XAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useState, useEffect } from "react";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import axios from "axios";
import {
  CircularProgress,
  Box,
  FormControl,
  Select,
  MenuItem,
  InputLabel,
} from "@mui/material";

const Chart = ({ aspect, title, role, accountNumber }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [transactionTypes, setTransactionTypes] = useState([]);
  const [selectedTransactionType, setSelectedTransactionType] = useState("");
  const authHeader = useAuthHeader();

  useEffect(() => {
    fetchTransactionTypes();
  }, []);

  useEffect(() => {
    if (selectedTransactionType) {
      fetchChartData();
    }
  }, [selectedTransactionType, accountNumber]);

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

  const fetchChartData = async () => {
    setLoading(true);
    try {
      const params = {};
      if (accountNumber && role !== "admin") {
        params.accountNumber = accountNumber;
      }

      const response = await axios.get(
        `${process.env.REACT_APP_API_BASE_URL_FINANCE}/api/v1/account/monthly-data/${selectedTransactionType}`,
        {
          headers: { Authorization: authHeader },
          params,
        }
      );

      setData(response.data.data.data || []);
    } catch (error) {
      console.error("Failed to fetch chart data:", error);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  const handleTransactionTypeChange = (event) => {
    setSelectedTransactionType(event.target.value);
  };

  if (loading && data.length === 0) {
    return (
      <div className="chart">
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          height="100%"
        >
          <CircularProgress sx={{ color: "rgb(28, 174, 79)" }} />
        </Box>
      </div>
    );
  }

  return (
    <div className="chart">
      <div className="header">
        <div className="title">{title}</div>
        <FormControl size="small" className="transaction-type-select">
          <InputLabel sx={{ color: "rgb(28, 174, 79)" }}>
            Transaction Type
          </InputLabel>
          <Select
            value={selectedTransactionType}
            onChange={handleTransactionTypeChange}
            label="Transaction Type"
            sx={{
              minWidth: 180,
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
            {transactionTypes.map((type) => (
              <MenuItem key={type.id} value={type.id}>
                {type.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>

      <ResponsiveContainer width="100%" aspect={aspect}>
        <AreaChart
          width={730}
          height={250}
          data={data}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="total" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="rgb(28, 174, 79)" stopOpacity={0.8} />
              <stop offset="95%" stopColor="rgb(28, 174, 79)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="name" stroke="gray" />
          <CartesianGrid strokeDasharray="3 3" className="chartGrid" />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="Total"
            stroke="rgb(28, 174, 79)"
            fillOpacity={1}
            fill="url(#total)"
          />
        </AreaChart>
      </ResponsiveContainer>

      {loading && data.length > 0 && (
        <Box
          position="absolute"
          top="50%"
          left="50%"
          sx={{ transform: "translate(-50%, -50%)" }}
        >
          <CircularProgress size={30} sx={{ color: "rgb(28, 174, 79)" }} />
        </Box>
      )}
    </div>
  );
};

export default Chart;