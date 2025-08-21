import React from 'react';
import Image from 'next/image';

const HeroSection = () => {
    return (
        <section style={{
            height: '100vh',
            position: 'relative',
            background: '#000',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center'
        }}>
            {/* Background Image */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: 1
            }}>
                <Image
                    src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                    alt="Elegant restaurant interior"
                    fill
                    style={{
                        objectFit: 'cover',
                        opacity: 0.4
                    }}
                />
            </div>

            {/* Dark Overlay */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'linear-gradient(135deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.6) 100%)',
                zIndex: 2
            }}></div>

            {/* Content */}
            <div style={{
                position: 'relative',
                zIndex: 3,
                maxWidth: '1400px',
                margin: '0 auto',
                padding: '0 40px',
                width: '100%'
            }}>
                <div style={{
                    maxWidth: '800px'
                }}>
                    {/* Premium Badge */}
                    <div style={{
                        display: 'inline-block',
                        border: '1px solid rgba(212, 175, 55, 0.5)',
                        padding: '8px 20px',
                        marginBottom: '40px',
                        background: 'rgba(0, 0, 0, 0.5)',
                        backdropFilter: 'blur(10px)'
                    }}>
                        <span style={{
                            color: '#d4af37',
                            fontSize: '12px',
                            fontWeight: '300',
                            letterSpacing: '2px',
                            textTransform: 'uppercase'
                        }}>
                            ★ Michelin Starred Experience
                        </span>
                    </div>

                    {/* Main Heading */}
                    <h1 style={{
                        fontSize: 'clamp(3rem, 8vw, 6rem)',
                        fontWeight: '300',
                        color: '#fff',
                        lineHeight: '1.1',
                        marginBottom: '30px',
                        fontFamily: "'Playfair Display', serif",
                        letterSpacing: '2px'
                    }}>
                        Culinary
                        <br />
                        <span style={{
                            fontStyle: 'italic',
                            color: '#d4af37'
                        }}>Excellence</span>
                    </h1>

                    {/* Subtitle */}
                    <p style={{
                        fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
                        color: 'rgba(255, 255, 255, 0.8)',
                        lineHeight: '1.6',
                        marginBottom: '50px',
                        fontWeight: '300',
                        maxWidth: '600px'
                    }}>
                        Experience the art of fine dining where every dish tells a story, 
                        crafted by world-renowned chefs in an atmosphere of unparalleled elegance.
                    </p>

                    {/* CTA Buttons */}
                    <div style={{
                        display: 'flex',
                        gap: '30px',
                        flexWrap: 'wrap',
                        alignItems: 'center'
                    }}>
                        <button style={{
                            background: '#d4af37',
                            border: 'none',
                            color: '#000',
                            padding: '18px 40px',
                            fontSize: '12px',
                            fontWeight: '400',
                            letterSpacing: '2px',
                            textTransform: 'uppercase',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            fontFamily: "'Playfair Display', serif"
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = '#f4e4bc';
                            e.target.style.transform = 'translateY(-2px)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = '#d4af37';
                            e.target.style.transform = 'translateY(0)';
                        }}>
                            Reserve Your Table
                        </button>

                        <button style={{
                            background: 'transparent',
                            border: '1px solid rgba(255, 255, 255, 0.3)',
                            color: '#fff',
                            padding: '18px 40px',
                            fontSize: '12px',
                            fontWeight: '300',
                            letterSpacing: '2px',
                            textTransform: 'uppercase',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            backdropFilter: 'blur(10px)'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                            e.target.style.borderColor = '#d4af37';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = 'transparent';
                            e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                        }}>
                            View Menu
                        </button>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div style={{
                    position: 'absolute',
                    bottom: '40px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '10px'
                }}>
                    <span style={{
                        color: 'rgba(255, 255, 255, 0.6)',
                        fontSize: '12px',
                        letterSpacing: '1px',
                        textTransform: 'uppercase'
                    }}>
                        Scroll to explore
                    </span>
                    <div style={{
                        width: '1px',
                        height: '40px',
                        background: 'linear-gradient(to bottom, #d4af37, transparent)',
                        animation: 'fadeInOut 2s infinite'
                    }}></div>
                </div>
            </div>

            {/* Add animations */}
            <style jsx>{`
                @keyframes fadeInOut {
                    0%, 100% { opacity: 0.3; }
                    50% { opacity: 1; }
                }
            `}</style>
        </section>
    );
};

export default HeroSection; 