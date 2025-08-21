import React from 'react';
import Image from 'next/image';

const MenuPreview = () => {
    const menuCategories = [
        {
            title: "Amuse-Bouche",
            description: "Exquisite bites to awaken the palate",
            items: [
                { name: "Oyster Pearls", description: "Fresh oyster with caviar and champagne foam", price: "28" },
                { name: "Foie Gras Macarons", description: "Delicate macarons filled with foie gras mousse", price: "32" }
            ]
        },
        {
            title: "Signatures",
            description: "Chef's masterful creations",
            items: [
                { name: "Wagyu Perfection", description: "A5 wagyu with truffle and gold leaf", price: "185" },
                { name: "Ocean Symphony", description: "Fresh lobster with sea urchin and caviar", price: "165" },
                { name: "Forest Harmony", description: "Wild mushrooms with aged parmesan", price: "95" }
            ]
        },
        {
            title: "Sweet Finales",
            description: "Artisanal desserts to conclude",
            items: [
                { name: "Chocolate Sphere", description: "Dark chocolate sphere with liquid gold center", price: "38" },
                { name: "Vanilla Dreams", description: "Madagascar vanilla soufflé with berry coulis", price: "35" }
            ]
        }
    ];

    return (
        <section style={{
            background: 'linear-gradient(180deg, #000 0%, #111 50%, #000 100%)',
            color: '#fff',
            padding: '120px 0',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background Pattern */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundImage: `
                    radial-gradient(circle at 20% 80%, rgba(212, 175, 55, 0.03) 0%, transparent 50%),
                    radial-gradient(circle at 80% 20%, rgba(212, 175, 55, 0.03) 0%, transparent 50%)
                `,
                zIndex: 1
            }}></div>

            <div style={{
                maxWidth: '1400px',
                margin: '0 auto',
                padding: '0 40px',
                position: 'relative',
                zIndex: 2
            }}>
                {/* Section Header */}
                <div style={{
                    textAlign: 'center',
                    marginBottom: '100px'
                }}>
                    <div style={{
                        display: 'inline-block',
                        border: '1px solid rgba(212, 175, 55, 0.3)',
                        padding: '8px 20px',
                        marginBottom: '30px',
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
                            Culinary Artistry
                        </span>
                    </div>
                    <h2 style={{
                        fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                        fontWeight: '300',
                        color: '#d4af37',
                        marginBottom: '30px',
                        fontFamily: "'Playfair Display', serif",
                        fontStyle: 'italic'
                    }}>
                        Our Signature Menu
                    </h2>
                    <p style={{
                        fontSize: '1.2rem',
                        color: 'rgba(255, 255, 255, 0.7)',
                        maxWidth: '700px',
                        margin: '0 auto',
                        lineHeight: '1.6',
                        fontWeight: '300'
                    }}>
                        Each dish is a carefully orchestrated symphony of flavors, textures, and aromas, 
                        designed to transport you on an unforgettable culinary journey.
                    </p>
                </div>

                {/* Menu Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                    gap: '60px',
                    marginBottom: '80px'
                }}>
                    {menuCategories.map((category, index) => (
                        <div key={index} style={{
                            background: 'rgba(0, 0, 0, 0.6)',
                            border: '1px solid rgba(212, 175, 55, 0.2)',
                            padding: '50px 40px',
                            backdropFilter: 'blur(20px)',
                            transition: 'all 0.5s ease'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'rgba(0, 0, 0, 0.8)';
                            e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'rgba(0, 0, 0, 0.6)';
                            e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.2)';
                        }}>
                            <div style={{ marginBottom: '40px' }}>
                                <h3 style={{
                                    fontSize: '2rem',
                                    fontWeight: '300',
                                    color: '#d4af37',
                                    marginBottom: '15px',
                                    fontFamily: "'Playfair Display', serif"
                                }}>
                                    {category.title}
                                </h3>
                                <p style={{
                                    color: 'rgba(255, 255, 255, 0.6)',
                                    fontSize: '1rem',
                                    fontStyle: 'italic',
                                    letterSpacing: '0.5px'
                                }}>
                                    {category.description}
                                </p>
                            </div>

                            <div style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '30px'
                            }}>
                                {category.items.map((item, itemIndex) => (
                                    <div key={itemIndex} style={{
                                        paddingBottom: '25px',
                                        borderBottom: itemIndex < category.items.length - 1 ? '1px solid rgba(255, 255, 255, 0.1)' : 'none'
                                    }}>
                                        <div style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'flex-start',
                                            marginBottom: '10px'
                                        }}>
                                            <h4 style={{
                                                fontSize: '1.3rem',
                                                fontWeight: '400',
                                                color: '#fff',
                                                margin: 0,
                                                flex: 1
                                            }}>
                                                {item.name}
                                            </h4>
                                            <span style={{
                                                fontSize: '1.2rem',
                                                color: '#d4af37',
                                                fontWeight: '300',
                                                marginLeft: '20px'
                                            }}>
                                                ${item.price}
                                            </span>
                                        </div>
                                        <p style={{
                                            color: 'rgba(255, 255, 255, 0.7)',
                                            fontSize: '0.95rem',
                                            lineHeight: '1.5',
                                            margin: 0,
                                            fontWeight: '300'
                                        }}>
                                            {item.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Wine Pairing Section */}
                <div style={{
                    textAlign: 'center',
                    background: 'rgba(212, 175, 55, 0.05)',
                    padding: '60px 40px',
                    border: '1px solid rgba(212, 175, 55, 0.2)',
                    backdropFilter: 'blur(10px)'
                }}>
                    <h3 style={{
                        fontSize: '2.5rem',
                        fontWeight: '300',
                        color: '#d4af37',
                        marginBottom: '25px',
                        fontFamily: "'Playfair Display', serif"
                    }}>
                        Wine Pairings
                    </h3>
                    <p style={{
                        fontSize: '1.1rem',
                        color: 'rgba(255, 255, 255, 0.8)',
                        maxWidth: '600px',
                        margin: '0 auto 30px auto',
                        lineHeight: '1.6'
                    }}>
                        Our sommelier has carefully curated an exceptional wine collection to complement each dish, 
                        featuring rare vintages and exclusive selections from renowned vineyards worldwide.
                    </p>
                    <button style={{
                        background: 'transparent',
                        border: '1px solid #d4af37',
                        color: '#d4af37',
                        padding: '15px 35px',
                        fontSize: '12px',
                        fontWeight: '300',
                        letterSpacing: '2px',
                        textTransform: 'uppercase',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        fontFamily: "'Playfair Display', serif"
                    }}
                    onMouseEnter={(e) => {
                        e.target.style.background = '#d4af37';
                        e.target.style.color = '#000';
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.background = 'transparent';
                        e.target.style.color = '#d4af37';
                    }}>
                        View Wine Collection
                    </button>
                </div>
            </div>

            {/* Decorative Elements */}
            <div style={{
                position: 'absolute',
                top: '10%',
                right: '-5%',
                width: '300px',
                height: '300px',
                border: '1px solid rgba(212, 175, 55, 0.1)',
                borderRadius: '50%',
                opacity: 0.3
            }}></div>
            <div style={{
                position: 'absolute',
                bottom: '15%',
                left: '-5%',
                width: '200px',
                height: '200px',
                border: '1px solid rgba(212, 175, 55, 0.1)',
                borderRadius: '50%',
                opacity: 0.3
            }}></div>
        </section>
    );
};

export default MenuPreview; 