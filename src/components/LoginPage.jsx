import React, { useState } from 'react';

/**
 * LoginPage Component
 * 
 * enhanced with:
 * - Gradient Logo Text Replacement
 * - Comprehensive Accessibility (Labels, Aria-roles)
 * - Improved Validation & Interaction logic
 * - Smooth Animations & Hover Effects
 */
const LoginPage = () => {
    // State management for form inputs
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    /**
     * Handles the login submission
     */
    const handleLogin = (e) => {
        e.preventDefault();

        // Safety check for empty fields (redundant with disabled button but good for robustness)
        if (!username || !password) {
            setError('Please enter your username and password.');
            // Explicit alert as requested
            alert('Missing details: Please fill in both username and password.');
            return;
        }

        setError('');

        // Log credentials to console as per requirements
        console.log('Login attempt recorded:', {
            identifier: username,
            password: password,
            timestamp: new Date().toISOString()
        });

        // Final feedback
        alert(`Success! Logging in as: ${username}`);
    };

    /**
     * Logic to disable login button
     * Button is disabled if either field is completely empty.
     */
    const isButtonDisabled = !username.trim() || !password.trim();

    return (
        <div className="login-container">
            <main className="login-content" role="main">

                {/* Main Login Card */}
                <section className="login-box" aria-labelledby="login-header">
                    <div className="logo-wrapper">
                        {/* Styled Placeholder Logo Text */}
                        <h1 id="login-header" className="insta-logo-text">Instagram</h1>
                    </div>

                    <form className="login-form" onSubmit={handleLogin}>
                        {/* Username/Email/Phone Input with Label */}
                        <div className="input-wrapper">
                            <input
                                type="text"
                                id="username"
                                name="username"
                                placeholder=" "
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                autoComplete="username"
                                required
                            />
                            <label htmlFor="username">Phone number, username, or email</label>
                        </div>

                        {/* Password Input with Label */}
                        <div className="input-wrapper">
                            <input
                                type="password"
                                id="password"
                                name="password"
                                placeholder=" "
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete="current-password"
                                required
                            />
                            <label htmlFor="password">Password</label>
                        </div>

                        {/* Submit Button - Disabled when inputs are empty */}
                        <button
                            type="submit"
                            className="login-btn"
                            disabled={isButtonDisabled}
                            aria-live="polite"
                        >
                            Log In
                        </button>

                        {/* Decorative 'OR' Divider */}
                        <div className="divider" role="presentation">
                            <div className="line"></div>
                            <div className="or-text">OR</div>
                            <div className="line"></div>
                        </div>

                        {/* Social Login Option */}
                        <button type="button" className="fb-login-btn">
                            <span className="fb-icon" aria-hidden="true">f</span>
                            Log in with Facebook
                        </button>

                        {/* Error Feedback Area */}
                        {error && (
                            <p className="error-msg" role="alert">
                                {error}
                            </p>
                        )}

                        {/* Helper Links */}
                        <a href="#" className="forgot-password">Forgot password?</a>
                    </form>
                </section>

                {/* Call to action for new users */}
                <section className="signup-box">
                    <p>
                        Don't have an account? <a href="#">Sign up for Instagram.</a>
                    </p>
                </section>

                {/* Mobile App Download Promotion */}
                <section className="get-app">
                    <p>Get the app.</p>
                    <div className="app-buttons">
                        <img
                            src="/src/images/googleplay_custom.png"
                            alt="Get it on Google Play"
                            className="store-badge"
                        />
                        <img
                            src="/src/images/playstore.png"
                            alt="Get it from Google Play"
                            className="store-badge"
                        />
                    </div>

                </section>
            </main>

            {/* Corporate Info Footer */}
            <footer className="footer" role="contentinfo">
                <nav className="footer-links" aria-label="Footer Navigation">
                    {['Meta', 'About', 'Blog', 'Jobs', 'Help', 'API', 'Privacy', 'Terms', 'Locations', 'Instagram Lite', 'Threads', 'Contact Uploading & Non-Users', 'Meta Verified'].map(link => (
                        <a key={link} href="#">{link}</a>
                    ))}
                </nav>
                <div className="footer-bottom">
                    <div className="lang-container">
                        <label htmlFor="lang-select" className="sr-only">Select Language</label>
                        <select id="lang-select" className="lang-select" defaultValue="English">
                            <option value="English">English</option>
                            <option value="Spanish">Español</option>
                            <option value="French">Français</option>
                        </select>
                    </div>
                    <span className="copyright">© 2024 Instagram from Meta</span>
                </div>
            </footer>
        </div>
    );
};

export default LoginPage;
