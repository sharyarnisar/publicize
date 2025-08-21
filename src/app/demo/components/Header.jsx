"use client"
import React, { useState, useEffect } from 'react';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Menu', href: '#menu' },
        { name: 'Gallery', href: '#gallery' },
        { name: 'Contact', href: '#contact' }
    ];

    return (
        <header style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 1000,
            background: isScrolled ? 'rgba(10, 10, 10, 0.95)' : 'transparent',
            backdropFilter: isScrolled ? 'blur(20px)' : 'none',
            borderBottom: isScrolled ? '1px solid rgba(212, 175, 55, 0.2)' : 'none',
            transition: 'all 0.3s ease',
            padding: '20px 0'
        }}>
            <div style={{
                maxWidth: '1400px',
                margin: '0 auto',
                padding: '0 40px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                {/* Logo */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '15px'
                }}>
                    <div style={{
                        width: '50px',
                        height: '50px',
                        background: 'linear-gradient(135deg, #d4af37 0%, #f7e98e 100%)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '24px',
                        fontWeight: 'bold',
                        color: '#0a0a0a',
                        boxShadow: '0 10px 30px rgba(212, 175, 55, 0.3)'
                    }}>
                        ⚜️
                    </div>
                    <div>
                        <h1 style={{
                            fontSize: '28px',
                            fontWeight: '700',
                            background: 'linear-gradient(135deg, #d4af37 0%, #f7e98e 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            margin: 0,
                            lineHeight: '1'
                        }}>
                            Lumière
                        </h1>
                        <p style={{
                            fontSize: '12px',
                            color: '#888',
                            margin: 0,
                            letterSpacing: '2px',
                            textTransform: 'uppercase'
                        }}>
                            Fine Dining
                        </p>
                    </div>
                </div>

                {/* Desktop Navigation */}
                <nav style={{
                    display: 'flex',
                    gap: '40px',
                    alignItems: 'center'
                }}>
                    {navItems.map((item, index) => (
                        <a
                            key={index}
                            href={item.href}
                            style={{
                                color: 'white',
                                textDecoration: 'none',
                                fontSize: '16px',
                                fontWeight: '500',
                                position: 'relative',
                                padding: '10px 0',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.color = '#d4af37';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.color = 'white';
                            }}
                        >
                            {item.name}
                            <span style={{
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                width: '0%',
                                height: '2px',
                                background: 'linear-gradient(135deg, #d4af37 0%, #f7e98e 100%)',
                                transition: 'width 0.3s ease'
                            }}></span>
                        </a>
                    ))}
                </nav>

                {/* Reservation Button */}
                <button style={{
                    background: 'linear-gradient(135deg, #d4af37 0%, #f7e98e 100%)',
                    color: '#0a0a0a',
                    border: 'none',
                    padding: '15px 30px',
                    borderRadius: '50px',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 10px 30px rgba(212, 175, 55, 0.3)'
                }}
                onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 15px 40px rgba(212, 175, 55, 0.4)';
                }}
                onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 10px 30px rgba(212, 175, 55, 0.3)';
                }}>
                    Reserve Table
                </button>

                {/* Mobile Menu Button */}
                <button
                    style={{
                        display: 'none',
                        background: 'none',
                        border: 'none',
                        color: 'white',
                        fontSize: '24px',
                        cursor: 'pointer'
                    }}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    ☰
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    background: 'rgba(10, 10, 10, 0.98)',
                    backdropFilter: 'blur(20px)',
                    padding: '30px 40px',
                    borderBottom: '1px solid rgba(212, 175, 55, 0.2)'
                }}>
                    {navItems.map((item, index) => (
                        <a
                            key={index}
                            href={item.href}
                            style={{
                                display: 'block',
                                color: 'white',
                                textDecoration: 'none',
                                fontSize: '18px',
                                fontWeight: '500',
                                padding: '15px 0',
                                borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                                transition: 'color 0.3s ease'
                            }}
                            onClick={() => setIsMobileMenuOpen(false)}
                            onMouseEnter={(e) => e.target.style.color = '#d4af37'}
                            onMouseLeave={(e) => e.target.style.color = 'white'}
                        >
                            {item.name}
                        </a>
                    ))}
                </div>
            )}

            <style jsx>{`
                @media (max-width: 768px) {
                    nav {
                        display: none !important;
                    }
                    button:last-of-type {
                        display: block !important;
                    }
                }
            `}</style>
        </header>
    );
};

export default Header; 