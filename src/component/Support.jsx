import React from "react"
import "./Support.css";

const Support = () => {

  return (
    <div className="support">

      <div className="top">
        <h1>Support Portal</h1>
        <button>My tickets</button>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Eg: How do I open my account? How do I activate F&O?"
        />
      </div>

    
      <div className="accordion-item">
        <div
          className="accordion-title"
          onClick={() =>
            setOpen(open === "account" ? "" : "account")
          }
        >
          <h3>Account Opening</h3>
        </div>

        {open === "account" && (
          <ul>
            <li>Resident individual</li>
            <li>Minor</li>
            <li>Non Resident Indian (NRI)</li>
            <li>Company, Partnership, HUF and LLP</li>
            <li>Glossary</li>
          </ul>
        )}
      </div>

      
      <div className="accordion-item">
        <div
          className="accordion-title"
          onClick={() =>
            setOpen(open === "zerodha" ? "" : "zerodha")
          }
        >
          <h3>Your Zerodha Account</h3>
        </div>

        {open === "zerodha" && (
          <ul>
            <li>Your Profile</li>
            <li>Account modification</li>
            <li>Client Master Report (CMR) and Depository Participant (DP)</li>
            <li>Nomination</li>
            <li>Transfer and conversion of securities</li>
          </ul>
        )}
      </div>

      
      <div className="accordion-item">
        <div
          className="accordion-title"
          onClick={() => setOpen(open === "kite" ? "" : "kite")}
        >
          <h3>Kite</h3>
        </div>

        {open === "kite" && (
          <ul>
            <li>IPO</li>
            <li>Trading FAQs</li>
            <li>Margin Trading Facility (MTF) and Margins</li>
            <li>Charts and orders</li>
            <li>Alerts and Nudges</li>
            <li>General</li>
          </ul>
        )}
      </div>

    
      <div className="accordion-item">
        <div
          className="accordion-title"
          onClick={() => setOpen(open === "funds" ? "" : "funds")}
        >
          <h3>Funds</h3>
        </div>

        {open === "funds" && (
          <ul>
            <li>Add money</li>
            <li>Withdraw money</li>
            <li>Add bank accounts</li>
            <li>eMandates</li>
          </ul>
        )}
      </div>

      
      <div className="accordion-item">
        <div
          className="accordion-title"
          onClick={() => setOpen(open === "console" ? "" : "console")}
        >
          <h3>Console</h3>
        </div>

        {open === "console" && (
          <ul>
            <li>Portfolio</li>
            <li>Corporate actions</li>
            <li>Funds statement</li>
            <li>Reports</li>
            <li>Profile</li>
            <li>Segments</li>
          </ul>
        )}
      </div>

    
      <div className="accordion-item">
        <div
          className="accordion-title"
          onClick={() => setOpen(open === "coin" ? "" : "coin")}
        >
          <h3>Coin</h3>
        </div>

        {open === "coin" && (
          <ul>
            <li>Mutual funds</li>
            <li>National Pension Scheme (NPS)</li>
            <li>Fixed Deposit (FD)</li>
            <li>Features on Coin</li>
            <li>Payments and Orders</li>
            <li>General</li>
          </ul>
        )}
      </div>
<div className="footer">
  <p>Zerodha Broking Ltd.: Member of NSE​&​ BSE – SEBI Registration no.: INZ000031633 CDSL: Depository services through Zerodha Broking Ltd. – SEBI Registration no.: IN-DP-431-2019 Commodity Trading through Zerodha Commodities Pvt. Ltd. MCX: 46025 – SEBI Registration no.: INZ000038238 Registered Address: Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to complaints@zerodha.com, for DP related to dp@zerodha.com. Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF

Procedure to file a complaint on SEBI SCORES: Register on SCORES portal. Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of the grievances

Smart Online Dispute Resolution | Grievances Redressal Mechanism

Investments in securities market are subject to market risks; read all the related documents carefully before investing.

Attention investors: 1) Stock brokers can accept securities as margins from clients only by way of pledge in the depository system w.e.f September 01, 2020. 2) Update your e-mail and phone number with your stock broker / depository participant and receive OTP directly from depository on your e-mail and/or mobile number to create pledge. 3) Check your securities / MF / bonds in the consolidated account statement issued by NSDL/CDSL every month.

"Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers. Receive information of your transactions directly from Exchange on your mobile/email at the end of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary." Dear Investor, if you are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not authorized anyone to trade on behalf of others. If you find anyone claiming to be part of Zerodha and offering such services, please create a ticket here.</p>
</div>
    </div>
    
  )
}

export default Support