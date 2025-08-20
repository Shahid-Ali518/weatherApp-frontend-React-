import React from 'react'

import "./About.css";

const AboutPage = () => {


    return (
        <div>
            <section className="about-section">
                <div className="about-content">
                    <h1 className="about-title">About SmartWeather</h1>
                    <p className="about-text">
                        <strong>SmartWeather</strong> is your intelligent companion for staying ahead of the skies.
                        Powered by advanced weather APIs, we deliver <span>real-time forecasts</span>,
                        <span>precise air quality insights</span>, and <span>beautiful astronomical data</span> right to your fingertips.
                    </p>
                    <p className="about-text">
                        Whether you're planning your morning jog, a weekend trip, or just curious about
                        the moon's illumination tonight, SmartWeather keeps you informed with <em>accuracy, style, and ease</em>.
                    </p>
                    <div className="about-highlights">
                        <div className="highlight-card">
                            🌤 Real-time Forecasts
                        </div>
                        <div className="highlight-card">
                            🌍 Air Quality Tracking
                        </div>
                        <div className="highlight-card">
                            🌙 Astro Information
                        </div>
                    </div>
                </div>
            </section>

        </div>
    )
}

export default AboutPage;
