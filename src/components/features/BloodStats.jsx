import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import './BloodStats.css';

const BloodStats = () => {
    const { ref, inView } = useInView({ triggerOnce: true });

    const stats = [
        {
            id: 1,
            label: 'Lives Saved This Year',
            value: 145000,
            suffix: '+',
            color: 'green',
            icon: '❤️',
            description: 'Lives transformed through your donations'
        },
        {
            id: 2,
            label: 'Active Donors',
            value: 50000,
            suffix: '+',
            color: 'blue',
            icon: '👥',
            description: 'Heroes making a difference daily'
        },
        {
            id: 3,
            label: 'Units Collected',
            value: 13600000,
            suffix: '',
            color: 'red',
            icon: '🩸',
            description: 'Blood units collected this year'
        },
        {
            id: 4,
            label: 'Partner Hospitals',
            value: 500,
            suffix: '+',
            color: 'orange',
            icon: '🏥',
            description: 'Hospitals in our network'
        }
    ];

    return (
        <section className="modern-stats-section pt-20" ref={ref}>
            <div className="stats-header">
                <h2 className="stats-title">
                    <span className="title-accent">💫</span>
                    Real-Time Impact
                    <span className="title-accent">💫</span>
                </h2>
                <p className="stats-subtitle">
                    See the difference we're making together in real-time
                </p>
            </div>
            
            <div className="stats-grid">
                {stats.map((stat, index) => (
                    <div 
                        key={stat.id} 
                        className={`modern-stat-card ${stat.color}`}
                        style={{ animationDelay: `${index * 0.1}s` }}
                    >
                        <div className="stat-icon">
                            {stat.icon}
                        </div>
                        <div className="stat-content">
                            <div className="stat-number">
                                {inView && (
                                    <CountUp 
                                        end={stat.value} 
                                        duration={2.5} 
                                        separator="," 
                                        suffix={stat.suffix}
                                    />
                                )}
                            </div>
                            <h3 className="stat-title">{stat.label}</h3>
                            <p className="stat-description">{stat.description}</p>
                        </div>
                        <div className="stat-bg-icon">
                            {stat.icon}
                        </div>
                    </div>
                ))}
            </div>

            {/* Real-time pulse indicators */}
            <div className="pulse-indicators">
                <div className="pulse-item">
                    <div className="pulse-dot green"></div>
                    <span>Someone donated in the last 30 seconds</span>
                </div>
                <div className="pulse-item">
                    <div className="pulse-dot red"></div>
                    <span>Emergency request fulfilled 2 minutes ago</span>
                </div>
            </div>
        </section>
    );
};

export default BloodStats;
