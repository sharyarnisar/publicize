"use client"
import React, { useState, useEffect } from 'react';

const Hero = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [scrollY, setScrollY] = useState(0);
    const [navbarHeight, setNavbarHeight] = useState(96);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    const heroImages = [
        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1920&q=80",
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80",
        "https://images.unsplash.com/photo-1559329007-40df8de8c4dd?auto=format&fit=crop&w=1920&q=80",
        "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1920&q=80"
    ];

    useEffect(() => {
        setIsVisible(true);
        
        // Measure navbar height and update on resize
        const measureNavbar = () => {
            try {
                const header = document.querySelector('header') || document.querySelector('nav');
                if (header) {
                    const measured = Math.ceil(header.getBoundingClientRect().height);
                    if (Number.isFinite(measured) && measured > 0) setNavbarHeight(measured);
                }
            } catch {}
        };
        measureNavbar();
        window.addEventListener('resize', measureNavbar);
        
        // Auto-slide functionality
        const slideInterval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % heroImages.length);
        }, 8000);

        // Parallax scroll effect
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener('scroll', handleScroll);

        // Mouse tracking for interactive elements
        const handleMouseMove = (e) => {
            setMousePosition({
                x: (e.clientX / window.innerWidth - 0.5) * 20,
                y: (e.clientY / window.innerHeight - 0.5) * 20
            });
        };
        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            clearInterval(slideInterval);
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', measureNavbar);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <section id="home" style={{
            position: 'relative',
            height: '100vh',
            overflow: 'hidden',
            background: '#0a0a0a',
            paddingTop: `${navbarHeight}px`,
            scrollMarginTop: `${navbarHeight}px`
        }}>
            {/* Professional Background System */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: 0,
                transform: `translateY(${scrollY * 0.3}px) translateX(${mousePosition.x * 0.5}px)`,
                transition: 'transform 0.1s ease-out'
            }}>
                {heroImages.map((image, index) => (
                    <div
                        key={index}
                        style={{
                            position: 'absolute',
                            top: '-10%',
                            left: '-10%',
                            width: '120%',
                            height: '120%',
                            opacity: currentSlide === index ? 1 : 0,
                            transition: 'opacity 2.5s cubic-bezier(0.4, 0, 0.2, 1)',
                            transform: `scale(${currentSlide === index ? 1 : 1.1})`,
                            transitionDuration: '8s'
                        }}
                    >
                        <img
                            src={image}
                            alt={`Professional Restaurant Interior ${index + 1}`}
                            style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                filter: 'brightness(0.4) contrast(1.2) saturate(0.9)',
                            }}
                            referrerPolicy="no-referrer"
                            loading="eager"
                            onError={(e) => {
                                e.target.style.display = 'none';
                            }}
                        />
                    </div>
                ))}
            </div>

            {/* Professional Gradient Overlay System */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: `
                    radial-gradient(circle at 30% 20%, rgba(212, 175, 55, 0.05) 0%, transparent 60%),
                    radial-gradient(circle at 70% 80%, rgba(0, 0, 0, 0.4) 0%, transparent 50%),
                    linear-gradient(135deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.3) 40%, rgba(0, 0, 0, 0.6) 100%),
                    linear-gradient(180deg, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.8) 100%)
                `,
                zIndex: 1
            }}></div>

            {/* Sophisticated Grid Pattern */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                opacity: '0.02',
                backgroundImage: `
                    linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
                `,
                backgroundSize: '60px 60px',
                zIndex: 2,
                transform: `translate(${mousePosition.x * 0.3}px, ${mousePosition.y * 0.3}px)`
            }}></div>

            {/* Professional Content Container */}
            <div style={{
                position: 'relative',
                height: `calc(100vh - ${navbarHeight}px)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 3,
                padding: '0 60px'
            }}>
                <div style={{
                    maxWidth: '1400px',
                    width: '100%',
                    textAlign: 'center'
                }}>
                    {/* Premium Brand Mark */}
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '50px',
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible ? 'translateY(0)' : 'translateY(-30px)',
                        transition: 'all 1.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.2s'
                    }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '30px',
                            padding: '20px 40px',
                            background: 'rgba(0, 0, 0, 0.4)',
                            backdropFilter: 'blur(20px)',
                            border: '1px solid rgba(212, 175, 55, 0.2)',
                            borderRadius: '2px'
                        }}>
                            <div style={{
                                width: '60px',
                                height: '1px',
                                background: 'linear-gradient(90deg, transparent, #d4af37, transparent)'
                            }}></div>
                            <div style={{
                                fontSize: '13px',
                                color: '#d4af37',
                                letterSpacing: '4px',
                                textTransform: 'uppercase',
                                fontWeight: '400',
                                fontFamily: "'Inter', sans-serif"
                            }}>
                                ◆ LUMIÈRE FINE DINING ◆
                            </div>
                            <div style={{
                                width: '60px',
                                height: '1px',
                                background: 'linear-gradient(90deg, transparent, #d4af37, transparent)'
                            }}></div>
                        </div>
                    </div>

                    {/* Professional Main Headline */}
                    <h1 style={{
                        fontSize: 'clamp(3.5rem, 10vw, 7.5rem)',
                        fontWeight: '300',
                        lineHeight: '0.9',
                        marginBottom: '40px',
                        fontFamily: "'Playfair Display', serif",
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
                        transition: 'all 2.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.5s',
                        textShadow: '0 30px 60px rgba(0, 0, 0, 0.8)',
                        letterSpacing: '-2px'
                    }}>
                        <div style={{
                            background: 'linear-gradient(135deg, #ffffff 0%, #e8e8e8 50%, #ffffff 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            marginBottom: '10px'
                        }}>
                            TRANSCENDENT
                        </div>
                        <div style={{
                            background: 'linear-gradient(135deg, #d4af37 0%, #f7e98e 30%, #d4af37 70%, #b8941f 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            fontStyle: 'italic',
                            fontWeight: '400'
                        }}>
                            Gastronomy
                        </div>
                    </h1>

                    {/* Professional Subtitle */}
                    <p style={{
                        fontSize: 'clamp(1.1rem, 2.5vw, 1.8rem)',
                        color: 'rgba(255, 255, 255, 0.85)',
                        lineHeight: '1.7',
                        marginBottom: '70px',
                        maxWidth: '700px',
                        margin: '0 auto 70px',
                        fontWeight: '300',
                        letterSpacing: '0.5px',
                        fontFamily: "'Inter', sans-serif",
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                        transition: 'all 2s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.8s'
                    }}>
                        Where culinary mastery converges with architectural excellence, 
                        creating an unparalleled symphony of taste, sophistication, and emotion
                    </p>

                    {/* Professional Action Buttons */}
                    <div style={{
                        display: 'flex',
                        gap: '30px',
                        justifyContent: 'center',
                        alignItems: 'center',
                        marginBottom: '80px',
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                        transition: 'all 2.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) 1.1s',
                        flexWrap: 'wrap'
                    }}>
                        <button style={{
                            background: 'linear-gradient(135deg, #d4af37 0%, #f7e98e 50%, #d4af37 100%)',
                            color: '#000',
                            border: 'none',
                            padding: '18px 45px',
                            fontSize: '14px',
                            fontWeight: '600',
                            letterSpacing: '1.5px',
                            textTransform: 'uppercase',
                            cursor: 'pointer',
                            borderRadius: '0',
                            transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                            boxShadow: '0 15px 35px rgba(212, 175, 55, 0.25)',
                            position: 'relative',
                            overflow: 'hidden',
                            fontFamily: "'Inter', sans-serif"
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.transform = 'translateY(-6px) scale(1.03)';
                            e.target.style.boxShadow = '0 25px 50px rgba(212, 175, 55, 0.4)';
                            e.target.style.background = 'linear-gradient(135deg, #f7e98e 0%, #d4af37 50%, #f7e98e 100%)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.transform = 'translateY(0) scale(1)';
                            e.target.style.boxShadow = '0 15px 35px rgba(212, 175, 55, 0.25)';
                            e.target.style.background = 'linear-gradient(135deg, #d4af37 0%, #f7e98e 50%, #d4af37 100%)';
                        }}>
                            RESERVE TABLE
                        </button>

                        <button style={{
                            background: 'rgba(255, 255, 255, 0.05)',
                            color: 'white',
                            border: '2px solid rgba(255, 255, 255, 0.2)',
                            padding: '16px 35px',
                            fontSize: '14px',
                            fontWeight: '500',
                            letterSpacing: '1px',
                            textTransform: 'uppercase',
                            cursor: 'pointer',
                            borderRadius: '0',
                            transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                            backdropFilter: 'blur(20px)',
                            position: 'relative',
                            overflow: 'hidden',
                            fontFamily: "'Inter', sans-serif"
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                            e.target.style.borderColor = '#d4af37';
                            e.target.style.transform = 'translateY(-3px)';
                            e.target.style.color = '#d4af37';
                            e.target.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.3)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                            e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.color = 'white';
                            e.target.style.boxShadow = 'none';
                        }}>
                            EXPLORE MENU
                        </button>
                    </div>

                    {/* Professional Feature Highlights */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '50px',
                        maxWidth: '1200px',
                        margin: '0 auto',
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
                        transition: 'all 2.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) 1.4s'
                    }}>
                        {[
                            { title: "MICHELIN STARRED", desc: "Award-winning culinary excellence", icon: "★" },
                            { title: "PRIVATE DINING", desc: "Exclusive intimate experiences", icon: "◆" },
                            { title: "WINE COLLECTION", desc: "Curated vintages from around the world", icon: "◇" }
                        ].map((feature, index) => (
                            <div key={index} style={{
                                padding: '30px 25px',
                                background: 'rgba(0, 0, 0, 0.3)',
                                backdropFilter: 'blur(20px)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                borderRadius: '2px',
                                textAlign: 'center',
                                transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                                cursor: 'pointer'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'rgba(212, 175, 55, 0.1)';
                                e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.3)';
                                e.currentTarget.style.transform = 'translateY(-8px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'rgba(0, 0, 0, 0.3)';
                                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}>
                                <div style={{
                                    fontSize: '24px',
                                    color: '#d4af37',
                                    marginBottom: '15px'
                                }}>{feature.icon}</div>
                                <h3 style={{
                                    fontSize: '14px',
                                    color: '#d4af37',
                                    letterSpacing: '2px',
                                    marginBottom: '10px',
                                    fontWeight: '600',
                                    fontFamily: "'Inter', sans-serif"
                                }}>{feature.title}</h3>
                                <p style={{
                                    fontSize: '13px',
                                    color: 'rgba(255, 255, 255, 0.7)',
                                    lineHeight: '1.5',
                                    fontFamily: "'Inter', sans-serif"
                                }}>{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Professional Scroll Indicator */}
            <div style={{
                position: 'absolute',
                bottom: '40px',
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '15px',
                opacity: isVisible ? 1 : 0,
                transition: 'all 1.5s ease-out 2.5s',
                zIndex: 4
            }}>
                <div style={{
                    fontSize: '11px',
                    color: 'rgba(255, 255, 255, 0.6)',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    fontFamily: "'Inter', sans-serif"
                }}>SCROLL TO EXPLORE</div>
                <div style={{
                    width: '1px',
                    height: '40px',
                    background: 'linear-gradient(to bottom, #d4af37, transparent)',
                    position: 'relative'
                }}>
                    <div style={{
                        position: 'absolute',
                        top: '0',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '3px',
                        height: '3px',
                        background: '#d4af37',
                        borderRadius: '50%',
                        animation: 'profesionalSlide 2.5s ease-in-out infinite'
                    }}></div>
                </div>
            </div>

            {/* Professional Image Navigation */}
            <div style={{
                position: 'absolute',
                bottom: '40px',
                right: '40px',
                display: 'flex',
                gap: '12px',
                zIndex: 4
            }}>
                {heroImages.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        style={{
                            width: currentSlide === index ? '40px' : '12px',
                            height: '3px',
                            background: currentSlide === index ? 
                                'linear-gradient(to right, #d4af37, #f7e98e)' : 
                                'rgba(255, 255, 255, 0.3)',
                            border: 'none',
                            cursor: 'pointer',
                            transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                            borderRadius: '2px'
                        }}
                        onMouseEnter={(e) => {
                            if (currentSlide !== index) {
                                e.target.style.background = 'rgba(255, 255, 255, 0.6)';
                                e.target.style.width = '20px';
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (currentSlide !== index) {
                                e.target.style.background = 'rgba(255, 255, 255, 0.3)';
                                e.target.style.width = '12px';
                            }
                        }}
                    ></button>
                ))}
            </div>

            <style jsx>{`
                @keyframes profesionalSlide {
                    0%, 100% { transform: translateX(-50%) translateY(0); opacity: 1; }
                    50% { transform: translateX(-50%) translateY(25px); opacity: 0.3; }
                }

                @media (max-width: 1024px) {
                    div[style*="gap: 30px"][style*="justify-content: center"] {
                        flex-direction: column !important;
                        gap: 20px !important;
                    }
                    
                    div[style*="grid-template-columns: repeat(auto-fit"] {
                        grid-template-columns: 1fr !important;
                        gap: 30px !important;
                        padding: 0 20px !important;
                    }
                }

                @media (max-width: 768px) {
                    section[style*="padding: 0 60px"] {
                        padding: 0 30px !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default Hero; 