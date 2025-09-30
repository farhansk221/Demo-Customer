import React from "react";
import '../components/CustomerHeader.css'

function SecondNavbar({ count = 0 }) {
  return (
    <div className="customers-header">
      All Customers <span className="customers-badge">{count}</span>
    </div>
  );
};

export default SecondNavbar;
