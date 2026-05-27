import React from 'react';

function Univers(){
    return(
        <div className="container mt-5 ">
      <div className="row  text-center">
        <h1>The Zerodha Universe</h1>
        <p className=" mt-3">Extend your trading and investment experience even further with our partner platforms</p>
        
        <div className="col-4 p-3  mt-4 ">
          <img src="/media/images/smallcaseLogo.png" />
          <p className="text-small text-muted">Thematic investment platform</p>
      </div>
        <div className="col-4 p-3 mt-4">
          <img src="/media/images/streakLogo.png"  style={{maxwidth:"100%", height:"55px"}}/>
          <p className="text-small text-muted">Algo & strstegy platform</p>
      </div>
        <div className="col-4 p-3  mt-4 ">
         <img src="/media/images/sensibullLogo.svg"  style={{maxwidth:"100%", height:"35px"}}/>
          <p className="text-small text-muted">Options trading platform</p>
      </div>
        <div className="col-4 p-3 mt-5 ">
          <img src="/media/images/zerodhaFundhouse.png" style={{maxwidth:"100%", height:"55px"}}/>
          <p className="text-small text-muted">Asset management</p>
      </div>
        <div className="col-4 p-3 mt-5">
          <img src="/media/images/goldenpiLogo.png" style={{maxwidth:"100%", height:"55px"}} />
          <p className="text-small text-muted">Bonds trading Platform</p>
      </div>
        <div className="col-4 p-3  mt-5 ">
         <img src="/media/images/dittoLogo.png"  style={{maxwidth:"100%", height:"55px"}}/>
          <p className="text-small text-muted">insurance</p>
      </div>
      <button
          className="p-2 btn btn-primary fs-5"
          style={{ width: "20%", margin: "0 auto" }}
        >
          Signup Now
        </button>
      </div>
    </div>
    );
}

export default Univers;