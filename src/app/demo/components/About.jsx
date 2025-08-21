"use client"
import React, { useState, useEffect, useRef } from 'react';

const About = () => {
    const [isVisible, setIsVisible] = useState(false);
    const aboutRef = useRef(null);
    const [chefSrc, setChefSrc] = useState("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80");

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.3 }
        );

        if (aboutRef.current) {
            observer.observe(aboutRef.current);
        }

        return () => {
            if (aboutRef.current) {
                observer.unobserve(aboutRef.current);
            }
        };
    }, []);

    const features = [
        {
            icon: "👨‍🍳",
            title: "Master Chefs",
            description: "World-class culinary artists with decades of experience"
        },
        {
            icon: "🌟",
            title: "Michelin Quality",
            description: "Premium ingredients sourced from the finest suppliers globally"
        },
        {
            icon: "🏛️",
            title: "Elegant Ambiance",
            description: "Sophisticated atmosphere designed for memorable dining"
        },
        {
            icon: "🍷",
            title: "Curated Wine",
            description: "Extensive collection of rare and exceptional vintages"
        }
    ];

    return (
        <section id="about" ref={aboutRef} style={{
            padding: '120px 0',
            background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background Elements */}
            <div style={{
                position: 'absolute',
                top: '-50%',
                right: '-20%',
                width: '40%',
                height: '200%',
                background: 'radial-gradient(circle, rgba(212, 175, 55, 0.05) 0%, transparent 70%)',
                transform: 'rotate(45deg)'
            }}></div>

            <div style={{
                maxWidth: '1400px',
                margin: '0 auto',
                padding: '0 40px'
            }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '80px',
                    alignItems: 'center',
                    marginBottom: '100px'
                }}>
                    {/* Left Content */}
                    <div style={{
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible ? 'translateX(0)' : 'translateX(-50px)',
                        transition: 'all 1s ease-out'
                    }}>
                        <div style={{
                            fontSize: '16px',
                            color: '#d4af37',
                            letterSpacing: '3px',
                            textTransform: 'uppercase',
                            marginBottom: '20px',
                            fontWeight: '500'
                        }}>
                            Our Story
                        </div>

                        <h2 style={{
                            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                            fontWeight: '700',
                            marginBottom: '30px',
                            lineHeight: '1.2',
                            background: 'linear-gradient(135deg, #ffffff 0%, #d4af37 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text'
                        }}>
                            Where Passion Meets
                            <span style={{
                                display: 'block',
                                background: 'linear-gradient(135deg, #d4af37 0%, #f7e98e 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text'
                            }}>
                                Perfection
                            </span>
                        </h2>

                        <p style={{
                            fontSize: '18px',
                            color: 'rgba(255, 255, 255, 0.8)',
                            lineHeight: '1.8',
                            marginBottom: '30px'
                        }}>
                            Born from a vision to create extraordinary dining experiences, Lumière has been 
                            setting the standard for culinary excellence since 1985. Our commitment to 
                            innovation, quality, and artistry has earned us recognition among the world's 
                            finest establishments.
                        </p>

                        <p style={{
                            fontSize: '16px',
                            color: 'rgba(255, 255, 255, 0.7)',
                            lineHeight: '1.6',
                            marginBottom: '40px'
                        }}>
                            Every dish tells a story, every flavor a carefully crafted symphony that 
                            celebrates the finest ingredients and culinary traditions from around the globe.
                        </p>

                        <div style={{
                            display: 'flex',
                            gap: '40px',
                            marginBottom: '40px'
                        }}>
                            <div>
                                <div style={{
                                    fontSize: '36px',
                                    fontWeight: '700',
                                    color: '#d4af37',
                                    marginBottom: '5px'
                                }}>
                                    35+
                                </div>
                                <div style={{
                                    fontSize: '14px',
                                    color: 'rgba(255, 255, 255, 0.6)',
                                    textTransform: 'uppercase',
                                    letterSpacing: '1px'
                                }}>
                                    Years Excellence
                                </div>
                            </div>
                            <div>
                                <div style={{
                                    fontSize: '36px',
                                    fontWeight: '700',
                                    color: '#d4af37',
                                    marginBottom: '5px'
                                }}>
                                    50K+
                                </div>
                                <div style={{
                                    fontSize: '14px',
                                    color: 'rgba(255, 255, 255, 0.6)',
                                    textTransform: 'uppercase',
                                    letterSpacing: '1px'
                                }}>
                                    Happy Guests
                                </div>
                            </div>
                        </div>

                        <button style={{
                            background: 'transparent',
                            color: '#d4af37',
                            border: '2px solid #d4af37',
                            padding: '15px 35px',
                            borderRadius: '50px',
                            fontSize: '16px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = '#d4af37';
                            e.target.style.color = '#0a0a0a';
                            e.target.style.transform = 'translateY(-2px)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = 'transparent';
                            e.target.style.color = '#d4af37';
                            e.target.style.transform = 'translateY(0)';
                        }}>
                            Discover Our Journey
                        </button>
                    </div>

                    {/* Right Images */}
                    <div style={{
                        position: 'relative',
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible ? 'translateX(0)' : 'translateX(50px)',
                        transition: 'all 1s ease-out 0.3s'
                    }}>
                        {/* Main Chef Image */}
                        <div style={{
                            position: 'relative',
                            borderRadius: '20px',
                            overflow: 'hidden',
                            boxShadow: '0 30px 60px rgba(0, 0, 0, 0.3)'
                        }}>
                            <img
                                src={chefSrc}
                                alt="Executive Chef"
                                style={{
                                    width: '100%',
                                    height: '600px',
                                    objectFit: 'cover',
                                    display: 'block'
                                }}
                                onError={() => setChefSrc('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80')}
                            />
                            <div style={{
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                right: 0,
                                background: 'linear-gradient(transparent, rgba(0, 0, 0, 0.8))',
                                padding: '40px 30px 30px',
                                color: 'white'
                            }}>
                                <h3 style={{
                                    fontSize: '24px',
                                    fontWeight: '600',
                                    marginBottom: '10px',
                                    color: '#d4af37'
                                }}>
                                    Chef Marcus Laurent
                                </h3>
                                <p style={{
                                    fontSize: '16px',
                                    color: 'rgba(255, 255, 255, 0.8)',
                                    margin: 0
                                }}>
                                    Executive Chef & Culinary Director
                                </p>
                            </div>
                        </div>

                        {/* Floating Award */}
                        <div style={{
                            position: 'absolute',
                            top: '-20px',
                            right: '-20px',
                            background: 'rgba(10, 10, 10, 0.9)',
                            backdropFilter: 'blur(20px)',
                            border: '2px solid #d4af37',
                            borderRadius: '15px',
                            padding: '20px',
                            textAlign: 'center',
                            animation: 'float 3s ease-in-out infinite'
                        }}>
                            <div style={{
                                fontSize: '32px',
                                marginBottom: '10px'
                            }}>
                                🏆
                            </div>
                            <div style={{
                                fontSize: '14px',
                                color: '#d4af37',
                                fontWeight: '600',
                                marginBottom: '5px'
                            }}>
                                Michelin
                            </div>
                            <div style={{
                                fontSize: '12px',
                                color: 'rgba(255, 255, 255, 0.8)'
                            }}>
                                5 Stars
                            </div>
                        </div>
                    </div>
                </div>

                
            </div>

            <style jsx>{`
                @media (max-width: 768px) {
                    div[style*="grid-template-columns: 1fr 1fr"] {
                        grid-template-columns: 1fr !important;
                        gap: 60px !important;
                    }
                    div[style*="grid-template-columns: repeat(auto-fit"] {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default About; 