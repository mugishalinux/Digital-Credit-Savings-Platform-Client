import "./widget.scss";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWallet";
import ReceiptOutlinedIcon from "@mui/icons-material/ReceiptOutlined";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";

const Widget = ({ type, amount = 0, diff = 0, isMoney = false }) => {
  let data;

  switch (type.toLowerCase()) {
    case "users":
      data = {
        title: "TOTAL USERS",
        isMoney: false,
        // link: "See all users",
        icon: (
          <PersonOutlinedIcon
            className="icon"
            style={{
              color: "rgb(28, 174, 79)",
              backgroundColor: "rgba(28, 174, 79, 0.2)",
            }}
          />
        ),
      };
      break;

    case "transactions":
      data = {
        title: "TRANSACTIONS",
        isMoney: false,
        // link: "View all transactions",
        icon: (
          <ReceiptOutlinedIcon
            className="icon"
            style={{
              backgroundColor: "rgba(28, 174, 79, 0.2)",
              color: "rgb(28, 174, 79)",
            }}
          />
        ),
      };
      break;

    case "accounts":
      data = {
        title: "TOTAL ACCOUNTS",
        isMoney: false,
        // link: "View all accounts",
        icon: (
          <AccountBalanceIcon
            className="icon"
            style={{
              backgroundColor: "rgba(28, 174, 79, 0.2)",
              color: "rgb(28, 174, 79)",
            }}
          />
        ),
      };
      break;

    case "deposits":
      data = {
        title: "TOTAL DEPOSITS",
        isMoney: true,
        // link: "View deposit history",
        icon: (
          <TrendingUpIcon
            className="icon"
            style={{
              backgroundColor: "rgba(28, 174, 79, 0.2)",
              color: "rgb(28, 174, 79)",
            }}
          />
        ),
      };
      break;

    case "withdrawals":
      data = {
        title: "TOTAL WITHDRAWALS",
        isMoney: true,
        // link: "View withdrawal history",
        icon: (
          <TrendingDownIcon
            className="icon"
            style={{
              backgroundColor: "rgba(255, 87, 34, 0.2)",
              color: "#ff5722",
            }}
          />
        ),
      };
      break;

    case "balance":
      data = {
        title: "CURRENT BALANCE",
        isMoney: true,
        // link: "See details",
        icon: (
          <AccountBalanceWalletOutlinedIcon
            className="icon"
            style={{
              backgroundColor: "rgba(28, 174, 79, 0.2)",
              color: "rgb(28, 174, 79)",
            }}
          />
        ),
      };
      break;

    default:
      data = {
        title: "N/A",
        isMoney: false,
        link: "",
        icon: null,
      };
      break;
  }

  return (
    <div className="widget">
      <div className="left">
        <span className="title">{data.title}</span>
        <span className="counter">
          {data.isMoney || isMoney ? "RWF" : ""} {parseFloat(amount).toLocaleString()}
        </span>
        <span className="link">{data.link}</span>
      </div>
      <div className="right">
        <div className={`percentage RWF{diff >= 0 ? "positive" : "negative"}`}>
          {diff >= 0 ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          {Math.abs(diff)} %
        </div>
        {data.icon}
      </div>
    </div>
  );
};

export default Widget;