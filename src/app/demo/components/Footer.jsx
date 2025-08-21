"use client"
import React from 'react';

const Footer = () => {
    const socialLinks = [
        { name: 'Facebook', icon: '📘', url: '#' },
        { name: 'Instagram', icon: '📷', url: '#' },
        { name: 'Twitter', icon: '🐦', url: '#' },
        { name: 'LinkedIn', icon: '💼', url: '#' }
    ];

    const quickLinks = [
        { name: 'About Us', href: '#about' },
        { name: 'Menu', href: '#menu' },
        { name: 'Gallery', href: '#gallery' },
        { name: 'Reservations', href: '#contact' },
        { name: 'Contact', href: '#contact' },
        { name: 'Private Events', href: '#' },
        { name: 'Gift Cards', href: '#' },
        { name: 'Careers', href: '#' }
    ];

    const contactInfo = [
        { label: 'Address', value: '123 Culinary Boulevard, Fine Dining District, City 12345' },
        { label: 'Phone', value: '+1 (555) 123-4567' },
        { label: 'Email', value: 'reservations@lumiere.com' },
        { label: 'Hours', value: 'Mon-Thu: 12:00-10:00 | Fri-Sun: 12:00-11:00' }
    ];

    return (
        <footer style={{
            background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
            color: 'white',
            padding: '80px 0 40px',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background Elements */}
            <div style={{
                position: 'absolute',
                top: '-100px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '600px',
                height: '300px',
                background: 'radial-gradient(ellipse, rgba(212, 175, 55, 0.05) 0%, transparent 70%)',
                borderRadius: '50%'
            }}></div>

            <div style={{
                maxWidth: '1400px',
                margin: '0 auto',
                padding: '0 40px'
            }}>
                {/* Main Footer Content */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '2fr 1fr 1fr 1.5fr',
                    gap: '60px',
                    marginBottom: '60px'
                }}>
                    {/* Brand Section */}
                    <div>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '15px',
                            marginBottom: '30px'
                        }}>
                            <div style={{
                                width: '60px',
                                height: '60px',
                                background: 'linear-gradient(135deg, #d4af37 0%, #f7e98e 100%)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '28px',
                                fontWeight: 'bold',
                                color: '#0a0a0a'
                            }}>
                                ⚜️
                            </div>
                            <div>
                                <h2 style={{
                                    fontSize: '32px',
                                    fontWeight: '700',
                                    background: 'linear-gradient(135deg, #d4af37 0%, #f7e98e 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text',
                                    margin: 0,
                                    lineHeight: '1'
                                }}>
                                    Lumière
                                </h2>
                                <p style={{
                                    fontSize: '14px',
                                    color: '#888',
                                    margin: 0,
                                    letterSpacing: '2px',
                                    textTransform: 'uppercase'
                                }}>
                                    Fine Dining Experience
                                </p>
                            </div>
                        </div>

                        <p style={{
                            fontSize: '16px',
                            color: 'rgba(255, 255, 255, 0.8)',
                            lineHeight: '1.8',
                            marginBottom: '30px'
                        }}>
                            Since 1985, Lumière has been the epitome of culinary excellence, 
                            offering an unforgettable dining experience that celebrates the art 
                            of fine cuisine and exceptional service.
                        </p>

                        {/* Awards */}
                        <div style={{
                            display: 'flex',
                            gap: '20px',
                            marginBottom: '30px'
                        }}>
                            <div style={{
                                background: 'rgba(212, 175, 55, 0.1)',
                                border: '1px solid rgba(212, 175, 55, 0.3)',
                                borderRadius: '10px',
                                padding: '15px 20px',
                                textAlign: 'center',
                                minWidth: '100px'
                            }}>
                                <div style={{
                                    fontSize: '24px',
                                    marginBottom: '5px'
                                }}>
                                    🏆
                                </div>
                                <div style={{
                                    fontSize: '12px',
                                    color: '#d4af37',
                                    fontWeight: '600'
                                }}>
                                    Michelin 2 Stars
                                </div>
                            </div>
                            <div style={{
                                background: 'rgba(212, 175, 55, 0.1)',
                                border: '1px solid rgba(212, 175, 55, 0.3)',
                                borderRadius: '10px',
                                padding: '15px 20px',
                                textAlign: 'center',
                                minWidth: '100px'
                            }}>
                                <div style={{
                                    fontSize: '24px',
                                    marginBottom: '5px'
                                }}>
                                    ⭐
                                </div>
                                <div style={{
                                    fontSize: '12px',
                                    color: '#d4af37',
                                    fontWeight: '600'
                                }}>
                                    AAA Five Diamond
                                </div>
                            </div>
                        </div>

                        {/* Newsletter */}
                        <div>
                            <h4 style={{
                                fontSize: '18px',
                                fontWeight: '600',
                                color: '#d4af37',
                                marginBottom: '15px'
                            }}>
                                Stay Updated
                            </h4>
                            <div style={{
                                display: 'flex',
                                gap: '10px'
                            }}>
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    style={{
                                        flex: '1',
                                        padding: '12px 15px',
                                        background: 'rgba(255, 255, 255, 0.1)',
                                        border: '1px solid rgba(255, 255, 255, 0.2)',
                                        borderRadius: '8px',
                                        color: 'white',
                                        fontSize: '14px',
                                        outline: 'none'
                                    }}
                                />
                                <button style={{
                                    background: 'linear-gradient(135deg, #d4af37 0%, #f7e98e 100%)',
                                    color: '#0a0a0a',
                                    border: 'none',
                                    padding: '12px 20px',
                                    borderRadius: '8px',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                                onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}>
                                    Subscribe
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 style={{
                            fontSize: '20px',
                            fontWeight: '600',
                            color: 'white',
                            marginBottom: '25px'
                        }}>
                            Quick Links
                        </h3>
                        <ul style={{
                            listStyle: 'none',
                            padding: 0,
                            margin: 0
                        }}>
                            {quickLinks.map((link, index) => (
                                <li key={index} style={{ marginBottom: '12px' }}>
                                    <a
                                        href={link.href}
                                        style={{
                                            color: 'rgba(255, 255, 255, 0.7)',
                                            textDecoration: 'none',
                                            fontSize: '16px',
                                            transition: 'all 0.3s ease',
                                            display: 'block',
                                            padding: '5px 0'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.target.style.color = '#d4af37';
                                            e.target.style.paddingLeft = '10px';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.color = 'rgba(255, 255, 255, 0.7)';
                                            e.target.style.paddingLeft = '0';
                                        }}
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social Media */}
                    <div>
                        <h3 style={{
                            fontSize: '20px',
                            fontWeight: '600',
                            color: 'white',
                            marginBottom: '25px'
                        }}>
                            Follow Us
                        </h3>
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '15px'
                        }}>
                            {socialLinks.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.url}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '12px',
                                        color: 'rgba(255, 255, 255, 0.7)',
                                        textDecoration: 'none',
                                        fontSize: '16px',
                                        transition: 'all 0.3s ease',
                                        padding: '8px 0'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.style.color = '#d4af37';
                                        e.target.style.transform = 'translateX(5px)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.color = 'rgba(255, 255, 255, 0.7)';
                                        e.target.style.transform = 'translateX(0)';
                                    }}
                                >
                                    <span style={{ fontSize: '20px' }}>{social.icon}</span>
                                    {social.name}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 style={{
                            fontSize: '20px',
                            fontWeight: '600',
                            color: 'white',
                            marginBottom: '25px'
                        }}>
                            Contact Info
                        </h3>
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '20px'
                        }}>
                            {contactInfo.map((info, index) => (
                                <div key={index}>
                                    <h4 style={{
                                        fontSize: '14px',
                                        fontWeight: '600',
                                        color: '#d4af37',
                                        margin: '0 0 5px 0',
                                        textTransform: 'uppercase',
                                        letterSpacing: '1px'
                                    }}>
                                        {info.label}
                                    </h4>
                                    <p style={{
                                        fontSize: '14px',
                                        color: 'rgba(255, 255, 255, 0.8)',
                                        margin: 0,
                                        lineHeight: '1.5'
                                    }}>
                                        {info.value}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div style={{
                    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                    paddingTop: '30px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '20px'
                }}>
                    <p style={{
                        fontSize: '14px',
                        color: 'rgba(255, 255, 255, 0.6)',
                        margin: 0
                    }}>
                        © 2024 Lumière Restaurant. All rights reserved. | 
                        <a href="#" style={{ color: '#d4af37', textDecoration: 'none', marginLeft: '5px' }}>Privacy Policy</a> | 
                        <a href="#" style={{ color: '#d4af37', textDecoration: 'none', marginLeft: '5px' }}>Terms of Service</a>
                    </p>
                    
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px'
                    }}>
                        <span style={{
                            fontSize: '14px',
                            color: 'rgba(255, 255, 255, 0.6)'
                        }}>
                            Made with
                        </span>
                        <span style={{
                            fontSize: '16px',
                            color: '#d4af37'
                        }}>
                            ❤️
                        </span>
                        <span style={{
                            fontSize: '14px',
                            color: 'rgba(255, 255, 255, 0.6)'
                        }}>
                            by Lumière Team
                        </span>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @media (max-width: 968px) {
                    div[style*="grid-template-columns: 2fr 1fr 1fr 1.5fr"] {
                        grid-template-columns: 1fr !important;
                        gap: 40px !important;
                    }
                    div[style*="display: flex"]:last-child {
                        flex-direction: column !important;
                        text-align: center !important;
                    }
                }
                @media (max-width: 768px) {
                    div[style*="display: flex"][style*="gap: 20px"] {
                        flex-direction: column !important;
                    }
                }
            `}</style>
        </footer>
    );
};

export default Footer; 