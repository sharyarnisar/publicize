import React from 'react';
import Image from 'next/image';

const TestimonialsSection = () => {
    const testimonials = [
        {
            name: "Isabella Rodriguez",
            title: "Food Critic, Michelin Guide",
            image: "https://images.unsplash.com/photo-1494790108755-2616b612b765?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
            text: "An extraordinary culinary journey that transcends expectations. Each dish is a masterpiece, perfectly balanced and beautifully presented. The attention to detail is simply unparalleled.",
            rating: 5
        },
        {
            name: "James Wellington",
            title: "Celebrity Chef & Author",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
            text: "Chef Antoine has created something truly special. The innovation combined with classical techniques results in an unforgettable dining experience that sets new standards.",
            rating: 5
        },
        {
            name: "Catherine Sinclair",
            title: "Wine Connoisseur",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
            text: "The wine pairing program is exceptional. Each selection perfectly complements the dishes, creating harmonious flavor combinations that elevate the entire meal to new heights.",
            rating: 5
        }
    ];

    const awards = [
        { title: "Michelin Star", year: "2023", description: "Exceptional cuisine worth a special journey" },
        { title: "World's 50 Best", year: "2023", description: "Ranked #12 globally" },
        { title: "James Beard Award", year: "2022", description: "Outstanding Chef" },
        { title: "Wine Spectator", year: "2023", description: "Grand Award Winner" }
    ];

    return (
        <section style={{
            background: '#000',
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
                        marginBottom: '30px',
                        fontFamily: "'Playfair Display', serif",
                        fontStyle: 'italic'
                    }}>
                        Acclaimed Excellence
                    </h2>
                    <p style={{
                        fontSize: '1.2rem',
                        color: 'rgba(255, 255, 255, 0.7)',
                        maxWidth: '600px',
                        margin: '0 auto',
                        lineHeight: '1.6',
                        fontWeight: '300'
                    }}>
                        Recognized by culinary experts and acclaimed by discerning diners worldwide.
                    </p>
                </div>

                {/* Testimonials Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                    gap: '50px',
                    marginBottom: '120px'
                }}>
                    {testimonials.map((testimonial, index) => (
                        <div key={index} style={{
                            background: 'rgba(17, 17, 17, 0.8)',
                            border: '1px solid rgba(212, 175, 55, 0.2)',
                            padding: '50px 40px',
                            textAlign: 'center',
                            position: 'relative',
                            backdropFilter: 'blur(10px)',
                            transition: 'all 0.5s ease'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-10px)';
                            e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.2)';
                        }}>
                            {/* Quote Icon */}
                            <div style={{
                                position: 'absolute',
                                top: '-15px',
                                left: '50%',
                                transform: 'translateX(-50%)',
                                background: '#000',
                                padding: '10px',
                                border: '1px solid rgba(212, 175, 55, 0.3)'
                            }}>
                                <span style={{
                                    fontSize: '24px',
                                    color: '#d4af37'
                                }}>"</span>
                            </div>

                            {/* Profile Image */}
                            <div style={{
                                width: '80px',
                                height: '80px',
                                borderRadius: '50%',
                                overflow: 'hidden',
                                margin: '0 auto 30px auto',
                                border: '3px solid #d4af37'
                            }}>
                                <Image
                                    src={testimonial.image}
                                    alt={testimonial.name}
                                    width={80}
                                    height={80}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover'
                                    }}
                                />
                            </div>

                            {/* Rating Stars */}
                            <div style={{
                                marginBottom: '25px'
                            }}>
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <span key={i} style={{
                                        color: '#d4af37',
                                        fontSize: '18px',
                                        marginRight: '3px'
                                    }}>★</span>
                                ))}
                            </div>

                            {/* Testimonial Text */}
                            <blockquote style={{
                                fontSize: '1.1rem',
                                fontStyle: 'italic',
                                color: 'rgba(255, 255, 255, 0.9)',
                                lineHeight: '1.6',
                                marginBottom: '30px',
                                fontWeight: '300'
                            }}>
                                {testimonial.text}
                            </blockquote>

                            {/* Author Info */}
                            <div>
                                <h4 style={{
                                    fontSize: '1.2rem',
                                    fontWeight: '400',
                                    color: '#d4af37',
                                    marginBottom: '5px'
                                }}>
                                    {testimonial.name}
                                </h4>
                                <p style={{
                                    fontSize: '0.9rem',
                                    color: 'rgba(255, 255, 255, 0.6)',
                                    margin: 0,
                                    letterSpacing: '0.5px'
                                }}>
                                    {testimonial.title}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Awards Section */}
                <div style={{
                    textAlign: 'center',
                    marginBottom: '80px'
                }}>
                    <h3 style={{
                        fontSize: '2.5rem',
                        fontWeight: '300',
                        color: '#d4af37',
                        marginBottom: '60px',
                        fontFamily: "'Playfair Display', serif"
                    }}>
                        Awards & Recognition
                    </h3>
                    
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '40px'
                    }}>
                        {awards.map((award, index) => (
                            <div key={index} style={{
                                background: 'rgba(0, 0, 0, 0.5)',
                                border: '1px solid rgba(212, 175, 55, 0.3)',
                                padding: '40px 30px',
                                textAlign: 'center',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'rgba(212, 175, 55, 0.1)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'rgba(0, 0, 0, 0.5)';
                            }}>
                                <div style={{
                                    fontSize: '2.5rem',
                                    marginBottom: '15px'
                                }}>
                                    🏆
                                </div>
                                <h4 style={{
                                    fontSize: '1.3rem',
                                    fontWeight: '400',
                                    color: '#d4af37',
                                    marginBottom: '10px'
                                }}>
                                    {award.title}
                                </h4>
                                <p style={{
                                    fontSize: '1rem',
                                    color: '#d4af37',
                                    marginBottom: '15px',
                                    fontWeight: '300'
                                }}>
                                    {award.year}
                                </p>
                                <p style={{
                                    fontSize: '0.9rem',
                                    color: 'rgba(255, 255, 255, 0.7)',
                                    lineHeight: '1.4',
                                    margin: 0
                                }}>
                                    {award.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Press Section */}
                <div style={{
                    textAlign: 'center',
                    background: 'rgba(17, 17, 17, 0.6)',
                    padding: '60px 40px',
                    border: '1px solid rgba(212, 175, 55, 0.2)'
                }}>
                    <h3 style={{
                        fontSize: '1.8rem',
                        fontWeight: '300',
                        color: '#d4af37',
                        marginBottom: '40px',
                        fontFamily: "'Playfair Display', serif"
                    }}>
                        Featured In
                    </h3>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: '60px',
                        flexWrap: 'wrap'
                    }}>
                        {['The New York Times', 'Food & Wine', 'Bon Appétit', 'Travel + Leisure'].map((publication, index) => (
                            <div key={index} style={{
                                color: 'rgba(255, 255, 255, 0.6)',
                                fontSize: '1.1rem',
                                fontWeight: '300',
                                letterSpacing: '1px',
                                transition: 'color 0.3s ease'
                            }}
                            onMouseEnter={(e) => e.target.style.color = '#d4af37'}
                            onMouseLeave={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.6)'}>
                                {publication}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Background Decorative Elements */}
            <div style={{
                position: 'absolute',
                top: '30%',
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
                width: '250px',
                height: '250px',
                border: '1px solid rgba(212, 175, 55, 0.1)',
                borderRadius: '50%',
                opacity: 0.3
            }}></div>
        </section>
    );
};

export default TestimonialsSection; 