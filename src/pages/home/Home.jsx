import "./home.scss";
import Sidebar from "../../components/sidebar/Sidebar";
import Navbar from "../../components/navbar/Navbar";
import Widget from "../../components/widget/Widget";
import Featured from "../../components/featured/Featured";
import Chart from "../../components/chart/Chart";
import Table from "../../components/table/Table";
import { useState, useEffect } from "react";
import useAuthUser from "react-auth-kit/hooks/useAuthUser";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";
import axios from "axios";

const Home = () => {
  const auth = useAuthUser();
  const authHeader = useAuthHeader();
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [dashboardData, setDashboardData] = useState({});
  const [loading, setLoading] = useState(false);

  const userRole = (auth?.role || "customer").toLowerCase();
  const isAdmin = userRole === "admin";
  const isCustomerOrCashier = userRole === "customer" || userRole === "cashier";

  const handleAccountSelect = (account) => {
    setSelectedAccount(account);
    if (isCustomerOrCashier) {
      fetchCustomerDashboardData(account.accountNumber);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      fetchAdminDashboardData();
    }
  }, [isAdmin]);

  const fetchAdminDashboardData = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_BASE_URL_FINANCE}/api/v1/account/admin/dashboard-summary`,
        {
          headers: { Authorization: authHeader },
        }
      );
      setDashboardData(response.data.data);
    } catch (error) {
      console.error("Failed to fetch admin dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCustomerDashboardData = async (accountNumber) => {
    setLoading(true);
    try {
      const [deposits, withdrawals, transactions] = await Promise.all([
        axios.get(
          `${process.env.REACT_APP_API_BASE_URL_FINANCE}/api/v1/account/deposits/${accountNumber}`,
          { headers: { Authorization: authHeader } }
        ),
        axios.get(
          `${process.env.REACT_APP_API_BASE_URL_FINANCE}/api/v1/account/withdrawals/${accountNumber}`,
          { headers: { Authorization: authHeader } }
        ),
        axios.get(
          `${process.env.REACT_APP_API_BASE_URL_FINANCE}/api/v1/account/transactions/${accountNumber}`,
          { headers: { Authorization: authHeader } }
        ),
      ]);

      setDashboardData({
        deposits: deposits.data.data,
        withdrawals: withdrawals.data.data,
        transactions: transactions.data.data,
      });
    } catch (error) {
      console.error("Failed to fetch customer dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home">
      <Sidebar />
      <div className="homeContainer">
        <Navbar onAccountSelect={handleAccountSelect} />

        {/* Widgets */}
        <div className="widgets">
          {isAdmin ? (
            <>
              <Widget
                type="users"
                amount={dashboardData.totalUsers || 0}
                diff={15}
              />
              <Widget
                type="transactions"
                amount={dashboardData.totalTransactions || 0}
                diff={10}
              />
              <Widget
                type="accounts"
                amount={dashboardData.totalAccounts || 0}
                diff={8}
              />
            </>
          ) : (
            <>
              <Widget
                type="deposits"
                amount={dashboardData.deposits?.totalDeposits || 0}
                diff={12}
                isMoney={true}
              />
              <Widget
                type="withdrawals"
                amount={dashboardData.withdrawals?.totalWithdrawals || 0}
                diff={-5}
                isMoney={true}
              />
              <Widget
                type="transactions"
                amount={dashboardData.transactions?.totalTransactions || 0}
                diff={8}
              />
              <Widget
                type="balance"
                amount={selectedAccount?.currentBalance || 0}
                diff={20}
                isMoney={true}
              />
            </>
          )}
        </div>


        <div className="charts">
          <Featured
            role={userRole}
            accountNumber={selectedAccount?.accountNumber}
          />
          <Chart
            title={isAdmin ? "Last 6 Months (All Transactions)" : "Last 6 Months (Deposits)"}
            aspect={2 / 1}
            role={userRole}
            accountNumber={selectedAccount?.accountNumber}
          />
        </div>


        <div className="listContainer">
          <div className="listTitle">Latest Transactions</div>
          <Table
            role={userRole}
            accountNumber={selectedAccount?.accountNumber}
          />
        </div>
      </div>
    </div>
  );
};

export default Home;