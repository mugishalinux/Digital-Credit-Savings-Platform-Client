import React, { useContext } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AuthOutlet from "@auth-kit/react-router/AuthOutlet";
import { DarkModeContext } from "./context/darkModeContext";
import "./style/dark.scss";

import Login from "./pages/login/Login";
import Signup from "./pages/signup/Signup";
import VerifyOtp from "./pages/otp/Otp";

import Home from "./pages/home/Home";
import NotFound from "./pages/notfound/NotFound";

import List from "./pages/list/List";
import Single from "./pages/single/Single";
import New from "./pages/new/New";
import { productInputs, userInputs } from "./formSource";

import AccountsList from "./pages/accounts/AccountsList";
import NewAccount from "./pages/accounts/NewAccount";
import TransactionDetails from "./pages/transactions/TransactionDetails";
import TransactionsList from "./pages/transactions/TransactionsList";
import NewTransaction from "./pages/transactions/NewTransaction"
import Profile from "./pages/profile/profile"

function App() {
  const { darkMode } = useContext(DarkModeContext);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <BrowserRouter>
        <Routes>

          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/verify-otp" element={<VerifyOtp />} />


          <Route element={<AuthOutlet fallbackPath="/login" />}>

            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Home />} />
            <Route path="/admin/dashboard" element={<Home />} />
            <Route path="/cashier/dashboard" element={<Home />} />


            <Route path="/accounts" element={<AccountsList />} />
            <Route path="/accounts/new" element={<NewAccount />} />
            <Route path="/accounts/:id" element={<Single />} />
            <Route path="/admin/accounts" element={<AccountsList />} />


            <Route path="/transactions" element={<TransactionsList />} />
            <Route path="/transactions/new" element={<NewTransaction />} />
            <Route path="/transactions/:id" element={<TransactionDetails />} />
            <Route path="/admin/transactions" element={<TransactionsList />} />




            <Route path="/loans" element={<NotFound />} />
            <Route path="/admin/loans" element={<NotFound />} />


            <Route path="/profile" element={<Profile />} />


            <Route path="/users">
              <Route index element={<List />} />
              <Route path=":userId" element={<Single />} />
              <Route
                path="new"
                element={<New inputs={userInputs} title="Add New User" />}
              />
            </Route>


            <Route path="/account-types" element={<NotFound />} />
            <Route path="/transaction-types" element={<NotFound />} />


            <Route path="/cashier/process" element={<NotFound />} />
            <Route path="/cashier/customers" element={<NotFound />} />
            <Route path="/cashier/transactions" element={<NotFound />} />
            <Route path="/cashier/cash-drawer" element={<NotFound />} />


            <Route path="/products">
              <Route index element={<List />} />
              <Route path=":productId" element={<Single />} />
              <Route
                path="new"
                element={<New inputs={productInputs} title="Add New Product" />}
              />
            </Route>


            <Route path="*" element={<NotFound />} />
          </Route>


          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;