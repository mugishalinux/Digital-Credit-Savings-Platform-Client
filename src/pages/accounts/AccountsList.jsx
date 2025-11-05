import "./accountsList.scss";
import Sidebar from "../../components/sidebar/Sidebar";
import Navbar from "../../components/navbar/Navbar";
import AccountsDatatable from "../../components/datatable/AccountsDatatable";

const AccountsList = () => {
  return (
    <div className="list">
      <Sidebar />
      <div className="listContainer">
        <Navbar />
        <AccountsDatatable />
      </div>
    </div>
  );
};

export default AccountsList;