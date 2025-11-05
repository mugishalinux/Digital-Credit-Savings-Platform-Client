import "./sidebar.scss";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import ReceiptIcon from "@mui/icons-material/Receipt";
import CategoryIcon from "@mui/icons-material/Category";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import SearchIcon from "@mui/icons-material/Search";
import PointOfSaleIcon from "@mui/icons-material/PointOfSale";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { DarkModeContext } from "../../context/darkModeContext";
import { useContext, useState } from "react";
import useSignOut from "react-auth-kit/hooks/useSignOut";
import useAuthUser from "react-auth-kit/hooks/useAuthUser";
import { toast } from "react-toastify";
import LogoutDialog from "./LogoutDialog";

const Sidebar = () => {
  const { dispatch } = useContext(DarkModeContext);
  const signOut = useSignOut();
  const navigate = useNavigate();
  const location = useLocation();
  const auth = useAuthUser();
  const [openDialog, setOpenDialog] = useState(false);

  const userRole = (auth?.role || "customer").toLowerCase();

  const handleLogoutClick = () => {
    setOpenDialog(true);
  };

  const handleConfirmLogout = () => {
    signOut();

    toast.success("Logged out successfully!", {
      position: "top-right",
      autoClose: 2000,
    });

    sessionStorage.clear();
    setOpenDialog(false);
    navigate("/login");
  };

  const handleCancelLogout = () => {
    setOpenDialog(false);
  };

  const isActive = (path) => {
    if (path === "/dashboard" || path === "/admin/dashboard" || path === "/cashier/dashboard") {
      return location.pathname === path || location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  const customerMenu = [
    { title: "Dashboard", path: "/dashboard", icon: <DashboardIcon className="icon" /> },
    { title: "Accounts", path: "/accounts", icon: <AccountBalanceIcon className="icon" /> },
    { title: "Loans", path: "/loans", icon: <MonetizationOnIcon className="icon" /> },
    { title: "Transactions", path: "/transactions", icon: <ReceiptIcon className="icon" /> },

  ];

  const adminMenu = [
    { title: "Dashboard", path: "/admin/dashboard", icon: <DashboardIcon className="icon" /> },
    { title: "Users", path: "/users", icon: <PersonOutlineIcon className="icon" /> },
    { title: "Accounts", path: "/accounts", icon: <AccountBalanceIcon className="icon" /> },
    { title: "Transactions", path: "/transactions", icon: <ReceiptIcon className="icon" /> },
    { title: "Account Types", path: "/account-types", icon: <CategoryIcon className="icon" /> },
    { title: "Transaction Types", path: "/transaction-types", icon: <CategoryIcon className="icon" /> },
    { title: "Loans", path: "/loans", icon: <MonetizationOnIcon className="icon" /> },
  ];

  const cashierMenu = [
    { title: "Dashboard", path: "/cashier/dashboard", icon: <DashboardIcon className="icon" /> },
    { title: "Process Transaction", path: "/cashier/process", icon: <PointOfSaleIcon className="icon" /> },
    { title: "Customer Lookup", path: "/cashier/customers", icon: <SearchIcon className="icon" /> },
    { title: "Transaction History", path: "/cashier/transactions", icon: <ReceiptIcon className="icon" /> },
    { title: "Cash Drawer", path: "/cashier/cash-drawer", icon: <AccountBalanceWalletIcon className="icon" /> },
  ];

  const menuItems =
    userRole === "admin" ? adminMenu :
      userRole === "cashier" ? cashierMenu :
        customerMenu;

  return (
    <div className="sidebar">
      <div className="top">
        <Link to="/" style={{ textDecoration: "none" }}>
          <span className="logo">Credit Jambo</span>
        </Link>
      </div>
      <hr />

      <div className="user-info">
        <div className="avatar">
          {auth?.name?.charAt(0)?.toUpperCase() || "U"}
        </div>
        <div className="user-details">
          <span className="user-name">{auth?.name || "User"}</span>
          <span className="user-role">{userRole.toUpperCase()}</span>
        </div>
      </div>
      <hr />

      <div className="center">
        <ul>
          <p className="title">MENU</p>
          {menuItems.map((item) => (
            <Link
              to={item.path}
              style={{ textDecoration: "none" }}
              key={item.path}
            >
              <li className={isActive(item.path) ? "active" : ""}>
                {item.icon}
                <span>{item.title}</span>
              </li>
            </Link>
          ))}

          <p className="title">USER</p>
          <Link to="/profile" style={{ textDecoration: "none" }}>
            <li className={isActive("/profile") ? "active" : ""}>
              <AccountCircleOutlinedIcon className="icon" />
              <span>Profile</span>
            </li>
          </Link>
          <li onClick={handleLogoutClick} style={{ cursor: "pointer" }}>
            <ExitToAppIcon className="icon" />
            <span>Logout</span>
          </li>
        </ul>
      </div>

      <div className="bottom">
        <div
          className="colorOption"
          onClick={() => dispatch({ type: "LIGHT" })}
        ></div>
        <div
          className="colorOption"
          onClick={() => dispatch({ type: "DARK" })}
        ></div>
      </div>

      <LogoutDialog
        open={openDialog}
        onClose={handleCancelLogout}
        onConfirm={handleConfirmLogout}
        userName={auth?.name}
      />
    </div>
  );
};

export default Sidebar;