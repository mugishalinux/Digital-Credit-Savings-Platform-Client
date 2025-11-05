import "./transactionsList.scss";
import Sidebar from "../../components/sidebar/Sidebar";
import Navbar from "../../components/navbar/Navbar";
import TransactionsDatatable from "../../components/datatable/TransactionsDatatable";

const TransactionsList = () => {
  return (
    <div className="list">
      <Sidebar />
      <div className="listContainer">
        <Navbar />
        <TransactionsDatatable />
      </div>
    </div>
  );
};

export default TransactionsList;