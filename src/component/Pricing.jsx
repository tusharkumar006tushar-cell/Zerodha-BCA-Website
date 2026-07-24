import React from 'react'
import "./Pricing.css"
const Pricing = () => {
  return (
<div class="charges-page">


  <section class="hero">
    <h1>Charges</h1>
    <p>List of all charges and taxes</p>
  </section>
  <div className="pricing-cards">

  <div className="pricing-card">
    <img src="https://zerodha.com/static/images/pricing-eq.svg" alt="" />
    <h2>Free equity delivery</h2>
    <p>
      All equity delivery investments (NSE, BSE) are absolutely free — ₹0 brokerage.
    </p>
  </div>

  <div className="pricing-card">
    <img src="https://zerodha.com/static/images/other-trades.svg" alt="" />
    <h2>Intraday and F&O trades</h2>
    <p>
      Flat ₹20 or 0.03% (whichever is lower) per executed order.
    </p>
  </div>

  <div className="pricing-card">
    <img src="https://zerodha.com/static/images/pricing-eq.svg" alt="" />
    <h2>Free direct MF</h2>
    <p>
      All direct mutual fund investments are absolutely free — ₹0 commissions & DP charges.
    </p>
  </div>

</div>
    <div className="charges">

      <h1 className="main-heading">Charges Explained</h1>

      <div className="charge-row">
        <div className="charge-left">
          <h2>Securities/Commodities Transaction Tax</h2>
        </div>

        <div className="charge-right">
          <p>
            Tax by the government when transacting on the exchanges. Charged as
            above on both buy and sell sides when trading equity delivery.
            Charged only on selling side when trading intraday or on F&O.
          </p>

          <p>
            When trading at Zerodha, STT/CTT can be a lot more than the
            brokerage we charge. Important to keep a tab.
          </p>
        </div>
      </div>

      <div className="charge-row">
        <div className="charge-left">
          <h2>Transaction / Turnover Charges</h2>
        </div>

        <div className="charge-right">
          <p>
            Charged by exchanges (NSE, BSE, MCX) on the value of your
            transactions.
          </p>

          <p>
            BSE has revised transaction charges in XC, XD, XT, Z and ZP groups
            to ₹10,000 per crore w.e.f 01.01.2016.
          </p>

          <p>
            BSE has revised transaction charges in SS and ST groups to
            ₹1,00,000 per crore of gross turnover.
          </p>

          <p>
            BSE has revised transaction charges for group A, B and other
            non-exclusive scrips at ₹375 per crore of turnover.
          </p>

          <p>
            BSE has revised transaction charges in M, MT, TS and MS groups to
            ₹275 per crore of gross turnover.
          </p>
        </div>
      </div>

      <div className="charge-row">
        <div className="charge-left">
          <h2>Call & Trade</h2>
        </div>

        <div className="charge-right">
          <p>
            Additional charges of ₹50 per order for orders placed through a
            dealer including auto square-off orders.
          </p>
        </div>
      </div>

      <div className="charge-row">
        <div className="charge-left">
          <h2>Stamp Charges</h2>
        </div>

        <div className="charge-right">
          <p>
            Stamp charges by the Government of India as per the Indian Stamp Act
            of 1899 for transactions on stock exchanges and depositories.
          </p>
        </div>
      </div>

      <div className="charge-row">
        <div className="charge-left">
          <h2>NRI Brokerage Charges</h2>
        </div>

        <div className="charge-right">
          <p>
            Non-PIS Account: 0.5% or ₹50 per executed order (whichever is
            lower).
          </p>

          <p>
            PIS Account: 0.5% or ₹200 per executed order (whichever is lower).
          </p>

          <p>₹500 + GST yearly AMC charges.</p>
        </div>
      </div>

      <div className="charge-row">
        <div className="charge-left">
          <h2>Account with Debit Balance</h2>
        </div>

        <div className="charge-right">
          <p>
            If your account has a debit balance, ₹40 per executed order will be
            charged instead of ₹20.
          </p>
        </div>
      </div>

      <div className="charge-row">
        <div className="charge-left">
          <h2>Investor Protection Fund (IPFT)</h2>
        </div>

        <div className="charge-right">
          <p>Equity & Futures: ₹0.01 per crore + GST.</p>
          <p>Options: ₹0.01 per crore + GST.</p>
          <p>Currency Futures: ₹0.05 per lakh + GST.</p>
          <p>Currency Options: ₹2 per lakh + GST.</p>
        </div>
      </div>

      <div className="charge-row">
        <div className="charge-left">
          <h2>Margin Trading Facility (MTF)</h2>
        </div>

        <div className="charge-right">
          <p>Interest: 0.04% per day.</p>
          <p>Brokerage: 0.3% or ₹20 per order.</p>
          <p>Pledge Charge: ₹15 + GST per ISIN.</p>
        </div>
      </div>

      <div className="charge-row">
        <div className="charge-left">
          <h2>GST</h2>
        </div>

        <div className="charge-right">
          <p>
            18% GST on brokerage, SEBI charges and transaction charges.
          </p>
        </div>
      </div>

      <div className="charge-row">
        <div className="charge-left">
          <h2>SEBI Charges</h2>
        </div>

        <div className="charge-right">
          <p>₹10 per crore + GST charged by SEBI.</p>
        </div>
      </div>

      <div className="charge-row">
        <div className="charge-left">
          <h2>DP Charges</h2>
        </div>

        <div className="charge-right">
          <p>
            ₹15.34 per scrip charged when stocks are sold irrespective of
            quantity.
          </p>

          <p>Female account holders receive ₹0.25 discount.</p>

          <p>Mutual funds & bonds get an additional ₹0.25 discount.</p>
        </div>
      </div>

      <div className="charge-row">
        <div className="charge-left">
          <h2>Pledging Charges</h2>
        </div>

        <div className="charge-right">
          <p>₹30 + GST per pledge request per ISIN.</p>
        </div>
      </div>

      <div className="charge-row">
        <div className="charge-left">
          <h2>AMC (Account Maintenance Charges)</h2>
        </div>

        <div className="charge-right">
          <p>Free for the first year.</p>
          <p>BSDA: Zero charges below ₹4,00,000 holdings.</p>
          <p>Non-BSDA: ₹300/year + GST.</p>
        </div>
      </div>

      <div className="charge-row">
        <div className="charge-left">
          <h2>Corporate Action Order Charges</h2>
        </div>

        <div className="charge-right">
          <p>₹20 + GST per order.</p>
        </div>
      </div>

      <div className="charge-row">
        <div className="charge-left">
          <h2>Off-market Transfer Charges</h2>
        </div>

        <div className="charge-right">
          <p>₹25 per transaction.</p>
        </div>
      </div>

      <div className="charge-row">
        <div className="charge-left">
          <h2>Physical CMR Request</h2>
        </div>

        <div className="charge-right">
          <p>First request is free.</p>
          <p>Later requests: ₹20 + ₹100 courier + GST.</p>
        </div>
      </div>

      <div className="charge-row">
        <div className="charge-left">
          <h2>Payment Gateway Charges</h2>
        </div>

        <div className="charge-right">
          <p>₹9 + GST (Free via UPI).</p>
        </div>
      </div>

      <div className="charge-row">
        <div className="charge-left">
          <h2>Delayed Payment Charges</h2>
        </div>

        <div className="charge-right">
          <p>18% per year or 0.05% per day on debit balance.</p>
        </div>
      </div>

      <div className="charge-row">
        <div className="charge-left">
          <h2>Trading using 3-in-1 Account</h2>
        </div>

        <div className="charge-right">
          <p>Delivery & MTF Brokerage: 0.5%.</p>
          <p>Intraday Brokerage: 0.05%.</p>
        </div>
      </div>

      <div className="charge-row">
        <div className="charge-left">
          <h2>Disclaimer</h2>
        </div>

        <div className="charge-right">
          <p>
            For delivery trades, minimum ₹0.01 per contract note is charged.
            Brokerage and statutory charges are applicable as per SEBI and
            exchange regulations. Additional charges apply for physical
            settlements and non-retail accounts.
          </p>
          </div>
          </div>
          </div>

          <footer className='footer'>
          <div className="footer-content">

    <p>
      Zerodha Broking Ltd.: Member of NSE, BSE, MCX & MSEI – SEBI Registration no.: INZ000031633.
      CDSL/NSDL: Depository services through Zerodha Broking Ltd. – SEBI Registration no.:
      IN-DP-431-2019. Registered Address: Zerodha Broking Ltd., #153/154, 4th Cross,
      Dollars Colony, Opp. Clarence Public School, J.P. Nagar 4th Phase,
      Bengaluru - 560078, Karnataka, India.
    </p>

    <p>
      For any complaints pertaining to securities broking please write to
      complaints@zerodha.com. For DP related complaints write to dp@zerodha.com.
      Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI.
    </p>

    <p>
      Procedure to file a complaint on SEBI SCORES: Register on the SCORES portal.
      Mandatory details include Name, PAN, Address, Mobile Number and Email ID.
      Benefits include effective communication and speedy grievance redressal.
    </p>

    <p>
      Investments in securities market are subject to market risks. Read all
      related documents carefully before investing.
    </p>

    <p>
      Attention Investors: Stock brokers can accept securities as margin only
      through the depository pledge system. Update your email and phone number
      to receive OTPs and transaction alerts directly from NSDL/CDSL.
    </p>

    <p>
      Prevent unauthorised transactions in your account by updating your mobile
      number and email address with your broker and depository participant.
      Receive transaction alerts directly from Exchanges and Depositories.
    </p>

    <p>
      Dear Investor, while applying for an IPO there is no need to issue a
      cheque. Authorise payment through your bank account. In case of
      non-allotment, the funds remain in your bank account.
    </p>

    <p>
      Zerodha does not provide stock tips or authorize anyone to trade on
      behalf of clients. Beware of fraudulent claims made in the company's name.
    </p>

    <p>
      Insurance advisory services and Fixed Deposit products offered through
      third-party partners are governed by their respective regulators and may
      not fall under SEBI SCORES/ODR grievance mechanisms.
    </p>
           </div>
           </footer>
      </div>
      
        
        )
        }

      export default Pricing