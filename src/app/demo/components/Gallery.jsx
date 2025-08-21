"use client"
import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

const Gallery = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const galleryRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        if (galleryRef.current) {
            observer.observe(galleryRef.current);
        }

        return () => {
            if (galleryRef.current) {
                observer.unobserve(galleryRef.current);
            }
        };
    }, []);

    const galleryImages = [
        {
            src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3000&q=80",
            alt: "Luxury Restaurant Interior",
            category: "Interior"
        },
        {
            src: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3000&q=80",
            alt: "Gourmet Signature Dish",
            category: "Food"
        },
        {
            src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3000&q=80",
            alt: "Elegant Fine Dining",
            category: "Ambiance"
        },
        {
            src: "https://images.unsplash.com/photo-1558030006-450675393462?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3000&q=80",
            alt: "Artisanal Cuisine",
            category: "Food"
        },
        {
            src: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3000&q=80",
            alt: "Premium Dining Setup",
            category: "Interior"
        },
        {
            src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3000&q=80",
            alt: "Culinary Masterpiece",
            category: "Food"
        },
        {
            src: "https://images.unsplash.com/photo-1547595628-c61a29f496f0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3000&q=80",
            alt: "Master Chef at Work",
            category: "Kitchen"
        },
        {
            src: "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3000&q=80",
            alt: "Exotic Flavors",
            category: "Food"
        },
        {
            src: "https://images.unsplash.com/photo-1547595628-c61a29f496f0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3000&q=80",
            alt: "Premium Wine Collection",
            category: "Beverages"
        },
        {
            src: "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3000&q=80",
            alt: "Fine Dining Experience",
            category: "Ambiance"
        },
        {
            src: "https://images.unsplash.com/photo-1558030006-450675393462?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3000&q=80",
            alt: "Premium Steak",
            category: "Food"
        },
        {
            src: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3000&q=80",
            alt: "Modern Restaurant Design",
            category: "Interior"
        }
    ];

    return (
        <section id="gallery" ref={galleryRef} style={{
            padding: '120px 0',
            background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background Elements */}
            <div style={{
                position: 'absolute',
                top: '-100px',
                left: '-100px',
                width: '300px',
                height: '300px',
                background: 'radial-gradient(circle, rgba(212, 175, 55, 0.1) 0%, transparent 70%)',
                borderRadius: '50%'
            }}></div>

            <div style={{
                maxWidth: '1400px',
                margin: '0 auto',
                padding: '0 40px'
            }}>
                {/* Header */}
                <div style={{
                    textAlign: 'center',
                    marginBottom: '80px',
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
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
                        Visual Experience
                    </div>
                    <h2 style={{
                        fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                        fontWeight: '700',
                        marginBottom: '20px',
                        background: 'linear-gradient(135deg, #ffffff 0%, #d4af37 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                    }}>
                        Gallery of Excellence
                    </h2>
                    <p style={{
                        fontSize: '18px',
                        color: 'rgba(255, 255, 255, 0.7)',
                        maxWidth: '600px',
                        margin: '0 auto'
                    }}>
                        Immerse yourself in the beauty of our culinary artistry and elegant atmosphere
                    </p>
                </div>

                {/* Gallery Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '20px',
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
                    transition: 'all 1s ease-out 0.3s'
                }}>
                    {galleryImages.map((image, index) => (
                        <div
                            key={index}
                            style={{
                                position: 'relative',
                                borderRadius: '15px',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                height: index % 3 === 0 ? '400px' : index % 3 === 1 ? '300px' : '350px'
                            }}
                            onClick={() => setSelectedImage(image)}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'scale(1.02)';
                                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'scale(1)';
                                e.currentTarget.style.boxShadow = 'none';
                            }}
                        >
                            <Image
                                src={image.src}
                                alt={image.alt}
                                fill
                                unoptimized
                                style={{
                                    objectFit: 'cover',
                                    transition: 'transform 0.3s ease'
                                }}
                            />
                            
                            {/* Overlay */}
                            <div style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                right: 0,
                                bottom: 0,
                                background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.2) 0%, rgba(0, 0, 0, 0.6) 100%)',
                                opacity: 0,
                                transition: 'opacity 0.3s ease',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexDirection: 'column'
                            }}
                            className="overlay"
                            >
                                <div style={{
                                    color: 'white',
                                    textAlign: 'center'
                                }}>
                                    <div style={{
                                        fontSize: '24px',
                                        marginBottom: '10px'
                                    }}>
                                        🔍
                                    </div>
                                    <h3 style={{
                                        fontSize: '20px',
                                        fontWeight: '600',
                                        marginBottom: '5px'
                                    }}>
                                        {image.alt}
                                    </h3>
                                    <p style={{
                                        fontSize: '14px',
                                        color: '#d4af37',
                                        textTransform: 'uppercase',
                                        letterSpacing: '1px'
                                    }}>
                                        {image.category}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* View More Button */}
                <div style={{
                    textAlign: 'center',
                    marginTop: '60px',
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                    transition: 'all 1s ease-out 0.6s'
                }}>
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
                        View All Photos
                    </button>
                </div>
            </div>

            {/* Lightbox Modal */}
            {selectedImage && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0, 0, 0, 0.9)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000,
                    padding: '40px'
                }}
                onClick={() => setSelectedImage(null)}
                >
                    <div style={{
                        position: 'relative',
                        maxWidth: '90vw',
                        maxHeight: '90vh',
                        borderRadius: '15px',
                        overflow: 'hidden'
                    }}
                    onClick={(e) => e.stopPropagation()}
                    >
                        <Image
                            src={selectedImage.src}
                            alt={selectedImage.alt}
                            width={800}
                            height={600}
                            unoptimized
                            style={{
                                width: '100%',
                                height: 'auto',
                                objectFit: 'contain'
                            }}
                        />
                        
                        {/* Close Button */}
                        <button
                            onClick={() => setSelectedImage(null)}
                            style={{
                                position: 'absolute',
                                top: '20px',
                                right: '20px',
                                background: 'rgba(0, 0, 0, 0.7)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '50%',
                                width: '50px',
                                height: '50px',
                                fontSize: '24px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.background = 'rgba(212, 175, 55, 0.8)';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.background = 'rgba(0, 0, 0, 0.7)';
                            }}
                        >
                            ×
                        </button>

                        {/* Image Info */}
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
                                marginBottom: '5px'
                            }}>
                                {selectedImage.alt}
                            </h3>
                            <p style={{
                                fontSize: '16px',
                                color: '#d4af37',
                                margin: 0,
                                textTransform: 'uppercase',
                                letterSpacing: '1px'
                            }}>
                                {selectedImage.category}
                            </p>
                        </div>
                    </div>
                </div>
            )}

            <style jsx>{`
                .overlay:hover {
                    opacity: 1 !important;
                }
                
                @media (max-width: 768px) {
                    div[style*="grid-template-columns: repeat(auto-fit, minmax(300px"] {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default Gallery; 