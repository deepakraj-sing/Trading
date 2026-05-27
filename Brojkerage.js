import React from "react";

function Brojkerage() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 text-center  border-top">
        <div className="col-8 p-4">
            <a href="" style={{textDecoration:"none"}}><h3 className="fs-5">Brokerage calculator</h3></a>
            <ul style={{textAlign:"left", lineHeight:"2.5" , fontsize: "12px"}} className="text-muted">
                <li>Call & Treads and RMS auto-squareoff:Additional changes of ₹50 + GST per order. </li>
                <li>Digital contract notes will be sent via e-mail.</li>
                <li>Physical copies of contract notes, if required shall be charged ₹20 per contract note. Courier changes apply.</li>
                <li>For NRi account (non-PIS), 0.5% or ₹100 per executed order for equity (whichever is lower)</li>
                <li>For NRI account (PIS), 0.5% or ₹200 per executed order for equity (whichever is lower)</li>
                <li>If the account is in dedit balance, any order placed will be changed ₹40 per executed order insttead of ₹20 per executed order.</li>
            </ul>
        </div>
        <div className="col-4 p-4">
           <a href="" style={{textDecoration:"none"}}> <h3 className="fs-5">List of charges</h3></a>
        </div>
      </div>
    </div>
  );
}

export default Brojkerage;
