export const userColumns = [
  { field: "id", headerName: "ID", width: 70 },
  {
    field: "user",
    headerName: "User",
    width: 230,
    renderCell: (params) => {
      return (
        <div className="cellWithImg">
          <img className="cellImg" src={params.row.img} alt="avatar" />
          {params.row.username}
        </div>
      );
    },
  },
  {
    field: "email",
    headerName: "Email",
    width: 230,
  },

  {
    field: "age",
    headerName: "Age",
    width: 100,
  },
  {
    field: "status",
    headerName: "Status",
    width: 160,
    renderCell: (params) => {
      return (
        <div className={`cellWithStatus ${params.row.status}`}>
          {params.row.status}
        </div>
      );
    },
  },
];

//temporary data
export const userRows = [
  {
    id: 1,
    username: "Snow",
    img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    status: "active",
    email: "1snow@gmail.com",
    age: 35,
  },
  {
    id: 2,
    username: "Jamie Lannister",
    img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    email: "2snow@gmail.com",
    status: "passive",
    age: 42,
  },
  {
    id: 3,
    username: "Lannister",
    img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    email: "3snow@gmail.com",
    status: "pending",
    age: 45,
  },
  {
    id: 4,
    username: "Stark",
    img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    email: "4snow@gmail.com",
    status: "active",
    age: 16,
  },
  {
    id: 5,
    username: "Targaryen",
    img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    email: "5snow@gmail.com",
    status: "passive",
    age: 22,
  },
  {
    id: 6,
    username: "Melisandre",
    img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    email: "6snow@gmail.com",
    status: "active",
    age: 15,
  },
  {
    id: 7,
    username: "Clifford",
    img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    email: "7snow@gmail.com",
    status: "passive",
    age: 44,
  },
  {
    id: 8,
    username: "Frances",
    img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    email: "8snow@gmail.com",
    status: "active",
    age: 36,
  },
  {
    id: 9,
    username: "Roxie",
    img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    email: "snow@gmail.com",
    status: "pending",
    age: 65,
  },
  {
    id: 10,
    username: "Roxie",
    img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    email: "snow@gmail.com",
    status: "active",
    age: 65,
  },
];



export const accountColumns = [
  { field: "id", headerName: "ID", width: 70 },
  {
    field: "accountNumber",
    headerName: "Account Number",
    width: 150,
  },
  {
    field: "accountName",
    headerName: "Account Name",
    width: 200,
  },
  {
    field: "accountType",
    headerName: "Account Type",
    width: 250,
    renderCell: (params) => {
      return (
        <div className="cellWithStatus">
          {params.row.accountType?.name || "N/A"}
        </div>
      );
    },
  },
  {
    field: "currentBalance",
    headerName: "Balance",
    width: 130,
    renderCell: (params) => {
      const balance = parseFloat(params.row.currentBalance);
      const isNegative = balance < 0;
      return (
        <div style={{
          color: isNegative ? "crimson" : "green",
          fontWeight: 600
        }}>
          ${balance.toLocaleString()}
        </div>
      );
    },
  },
  {
    field: "accountStatus",
    headerName: "Status",
    width: 120,
    renderCell: (params) => {
      return (
        <div className={`cellWithStatus ${params.row.accountStatus}`}>
          {params.row.accountStatus}
        </div>
      );
    },
  },
];

export const accountRows = [
  {
    id: 1,
    accountNumber: "10192821668003",
    accountName: "Customer A",
    accountType: { name: "CUSTOMER ACCOUNT" },
    currentBalance: "109999.00",
    accountStatus: "active",
    maximumCredit: "60000000.00",
    maximumDebit: "50000.00",
  },
  {
    id: 2,
    accountNumber: "10129337421003",
    accountName: "Customer B",
    accountType: { name: "CUSTOMER ACCOUNT" },
    currentBalance: "2000.00",
    accountStatus: "active",
    maximumCredit: "40000000.00",
    maximumDebit: "1000.00",
  },
];

export const transactionColumns = [
  { field: "id", headerName: "ID", width: 70 },
  {
    field: "referenceNumber",
    headerName: "Reference",
    width: 150,
  },
  {
    field: "transactionType",
    headerName: "Type",
    width: 120,
    renderCell: (params) => {
      return (
        <div className="cellWithStatus">
          {params.row.transactionType?.name || "N/A"}
        </div>
      );
    },
  },
  {
    field: "fromAccount",
    headerName: "From Account",
    width: 150,
    renderCell: (params) => {
      return (
        <div>{params.row.debitedAccount?.accountNumber || "N/A"}</div>
      );
    },
  },
  {
    field: "toAccount",
    headerName: "To Account",
    width: 150,
    renderCell: (params) => {
      return (
        <div>{params.row.creditAccount?.accountNumber || "N/A"}</div>
      );
    },
  },
  {
    field: "amount",
    headerName: "Amount",
    width: 130,
    renderCell: (params) => {
      return (
        <div style={{
          color: "rgb(28, 174, 79)",
          fontWeight: 600
        }}>
          ${parseFloat(params.row.amount).toLocaleString()}
        </div>
      );
    },
  },
  {
    field: "transactionStatus",
    headerName: "Status",
    width: 120,
    renderCell: (params) => {
      return (
        <div className={`cellWithStatus ${params.row.transactionStatus?.toLowerCase()}`}>
          {params.row.transactionStatus}
        </div>
      );
    },
  },
  {
    field: "created_at",
    headerName: "Date",
    width: 180,
    renderCell: (params) => {
      const date = new Date(params.row.created_at);
      return <div>{date.toLocaleString()}</div>;
    },
  },
];
