import React from 'react';
import Image from 'next/image';

const ExperienceSection = () => {
    const experiences = [
        {
            image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80",
            title: "Intimate Atmosphere",
            subtitle: "Carefully curated ambiance"
        },
        {
            image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
            title: "Culinary Artistry",
            subtitle: "Masterfully crafted dishes"
        },
        {
            image: "https://images.unsplash.com/photo-1559329007-40df8de8c4dd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
            title: "Premium Service",
            subtitle: "Exceptional hospitality"
        }
    ];

    return (
        <section style={{
            background: '#111',
            color: '#fff',
            padding: '120px 0',
            position: 'relative'
        }}>
            <div style={{
                maxWidth: '1400px',
                margin: '0 auto',
                padding: '0 40px'
            }}>
                {/* Section Header */}
                <div style={{
                    textAlign: 'center',
                    marginBottom: '100px'
                }}>
                    <h2 style={{
                        fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                        fontWeight: '300',
                        color: '#d4af37',
                        marginBottom: '20px',
                        fontFamily: "'Playfair Display', serif",
                        fontStyle: 'italic'
                    }}>
                        The Art of Fine Dining
                    </h2>
                    <p style={{
                        fontSize: '1.2rem',
                        color: 'rgba(255, 255, 255, 0.7)',
                        maxWidth: '600px',
                        margin: '0 auto',
                        lineHeight: '1.6',
                        fontWeight: '300'
                    }}>
                        Where culinary excellence meets timeless elegance, creating moments that transcend the ordinary dining experience.
                    </p>
                </div>

                {/* Experience Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                    gap: '40px',
                    marginBottom: '100px'
                }}>
                    {experiences.map((exp, index) => (
                        <div key={index} style={{
                            position: 'relative',
                            height: '500px',
                            overflow: 'hidden',
                            cursor: 'pointer',
                            transition: 'transform 0.5s ease'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'scale(1.02)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'scale(1)';
                        }}>
                            <Image
                                src={exp.image}
                                alt={exp.title}
                                fill
                                style={{
                                    objectFit: 'cover',
                                    transition: 'transform 0.5s ease'
                                }}
                            />
                            <div style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                right: 0,
                                bottom: 0,
                                background: 'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 100%)',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'flex-end',
                                padding: '40px'
                            }}>
                                <h3 style={{
                                    fontSize: '1.8rem',
                                    fontWeight: '300',
                                    color: '#fff',
                                    marginBottom: '10px',
                                    fontFamily: "'Playfair Display', serif"
                                }}>
                                    {exp.title}
                                </h3>
                                <p style={{
                                    color: '#d4af37',
                                    fontSize: '1rem',
                                    fontWeight: '300',
                                    letterSpacing: '1px'
                                }}>
                                    {exp.subtitle}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Quote Section */}
                <div style={{
                    textAlign: 'center',
                    maxWidth: '800px',
                    margin: '0 auto'
                }}>
                    <div style={{
                        fontSize: '3rem',
                        color: '#d4af37',
                        marginBottom: '30px',
                        opacity: 0.6
                    }}>
                        "
                    </div>
                    <blockquote style={{
                        fontSize: 'clamp(1.2rem, 2.5vw, 1.8rem)',
                        fontStyle: 'italic',
                        color: 'rgba(255, 255, 255, 0.9)',
                        lineHeight: '1.6',
                        fontWeight: '300',
                        marginBottom: '30px',
                        fontFamily: "'Playfair Display', serif"
                    }}>
                        Excellence is never an accident. It is always the result of high intention, 
                        sincere effort, and intelligent execution; it represents the wise choice of many alternatives.
                    </blockquote>
                    <footer style={{
                        fontSize: '0.9rem',
                        color: '#d4af37',
                        letterSpacing: '2px',
                        textTransform: 'uppercase'
                    }}>
                        — Chef Antoine Dubois
                    </footer>
                </div>
            </div>

            {/* Decorative Elements */}
            <div style={{
                position: 'absolute',
                top: '20%',
                left: '-100px',
                width: '200px',
                height: '200px',
                border: '1px solid rgba(212, 175, 55, 0.1)',
                borderRadius: '50%',
                opacity: 0.3
            }}></div>
            <div style={{
                position: 'absolute',
                bottom: '20%',
                right: '-100px',
                width: '150px',
                height: '150px',
                border: '1px solid rgba(212, 175, 55, 0.1)',
                borderRadius: '50%',
                opacity: 0.3
            }}></div>
        </section>
    );
};

export default ExperienceSection; 