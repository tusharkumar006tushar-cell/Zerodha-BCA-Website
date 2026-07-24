import React from 'react'
import "./Signup.css"
const Signup = () => {
  return (
    <div>
      <section>
        <h1>Open your online investment account</h1>
        <img src="https://zerodha.com/static/images/account_open.svg"></img>
        <p>
          Start investing in stocks, mutual funds, ETFs and more with a secure
          and easy-to-use platform.
        </p>

        <button>Sign up Now</button>

        <div>
          <input
            type="text"
            placeholder="Enter your mobile number"
          />
          <button>Get OTP</button>
        </div>
      </section>

      <section>
        <h2>Investment Options</h2>

        <div>
          <h3>Stocks</h3>
          <p>Invest in exchange-listed companies.</p>
        </div>

        <div>
          <h3>Mutual Funds</h3>
          <p>Grow your wealth with diversified funds.</p>
        </div>

        <div>
          <h3>IPO</h3>
          <p>Apply for upcoming public offerings.</p>
        </div>

        <div>
          <h3>Futures & Options</h3>
          <p>Trade derivatives efficiently.</p>
        </div>
      </section>

      <section>
        <h2>Steps to Open an Account</h2>
        <img src="https://zerodha.com/static/images/steps-acop.svg"></img>

        <ol>
          <li>Enter your details.</li>
          <li>Complete verification.</li>
          <li>Start investing.</li>
        </ol>
      </section>

      <section>
        <h2>Benefits</h2>

        <div>
          <h3>Low Cost</h3>
          <p>Transparent pricing with no hidden charges.</p>
        </div>

        <div>
          <h3>Simple Platform</h3>
          <p>Easy-to-use interface for everyone.</p>
        </div>

        <div>
          <h3>Secure</h3>
          <p>Your data and investments stay protected.</p>
        </div>
      </section>

      <section>
        <h2>Account Types</h2>

        <ul>
          <li>Individual Account</li>
          <li>NRI Account</li>
          <li>Family Account</li>
          <li>Business Account</li>
        </ul>
      </section>

      <section>
        <h2>Frequently Asked Questions</h2>

        <p>What documents are required?</p>
        <p>How long does account opening take?</p>
        <p>Can I invest using mobile?</p>
      </section>

      <section>
        <h2>Start Investing Today</h2>

        <p>Create your account and begin your investment journey.</p>

        <button>Get Started</button>
      </section>
   
    <div className="footer">
      <p>
        &copy; 2026 TradePro Securities Ltd. All rights reserved.
      </p>

      <p>
        TradePro Securities Ltd. is a registered financial services company.
        Investing in securities is subject to market risks. Please read all
        relevant documents carefully before making any investment decisions.
      </p>

      <p>
        Investors should keep their mobile number and email address updated to
        receive important account notifications and transaction alerts.
      </p>

      <p>
        For any account-related queries, please contact our customer support
        team through the official support portal.
      </p>

      <p>
        Terms & Conditions | Privacy Policy | Investor Charter | Risk
        Disclosure | Sitemap
      </p>
    </div>
    </div>

  )
}

export default Signup