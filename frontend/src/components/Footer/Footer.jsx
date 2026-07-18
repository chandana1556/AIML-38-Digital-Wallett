import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">

            <div className="footer-container">

                <div className="footer-section">
                    <h2>💳 Digital Wallet</h2>

                    <p>
                        AI Powered Digital Wallet that helps users
                        manage money securely and efficiently.
                    </p>
                </div>

                <div className="footer-section">
                    <h3>Quick Links</h3>

                    <ul>
                        <li>Home</li>
                        <li>Features</li>
                        <li>About</li>
                        <li>Contact</li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h3>Services</h3>

                    <ul>
                        <li>Wallet</li>
                        <li>Transactions</li>
                        <li>AI Expense Tracker</li>
                        <li>Budget Planner</li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h3>Contact</h3>

                    <p>Email : support@digitalwallet.com</p>

                    <p>Phone : +91 9876543210</p>

                </div>

            </div>

            <hr />

            <p className="copyright">
                © 2026 AI Smart Digital Wallet. All Rights Reserved.
            </p>

        </footer>
    );
}

export default Footer;