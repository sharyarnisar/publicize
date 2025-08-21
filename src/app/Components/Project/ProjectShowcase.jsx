import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import SectionTitle from '../Common/SectionTitle';

const ProjectShowcase = () => {
    const projectFeatures = [
        {
            icon: "/assets/images/icon/checkmarkIcon.svg",
            title: "Real-time Reservations",
            description: "Instant booking confirmations with live table availability"
        },
        {
            icon: "/assets/images/icon/checkmarkIcon.svg", 
            title: "Smart Menu Integration",
            description: "Dynamic menu display with real-time pricing and availability"
        },
        {
            icon: "/assets/images/icon/checkmarkIcon.svg",
            title: "Customer Reviews",
            description: "Integrated review system with photo uploads and ratings"
        },
        {
            icon: "/assets/images/icon/checkmarkIcon.svg",
            title: "Payment Gateway",
            description: "Secure payment processing with multiple payment options"
        }
    ];

    return (
        <section className="project-showcase-section section-padding fix" style={{
            background: 'linear-gradient(135deg, #f8f9ff 0%, #e8f2ff 100%)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background decorative elements */}
            <div style={{
                position: 'absolute',
                top: '-50px',
                right: '-50px',
                width: '200px',
                height: '200px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: '50%',
                opacity: '0.1',
                zIndex: 1
            }}></div>
            <div style={{
                position: 'absolute',
                bottom: '-100px',
                left: '-100px',
                width: '300px',
                height: '300px',
                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                borderRadius: '50%',
                opacity: '0.08',
                zIndex: 1
            }}></div>

            <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                {/* Section Header */}
                <div className="row">
                    <div className="col-12 text-center mb-5">
                        <div className="section-title">
                            <SectionTitle
                                SubTitle="Our Featured Project"
                                Title="Restaurant Booking Platform"
                            />
                            <p className="section-desc" style={{
                                fontSize: 'clamp(16px, 2.5vw, 18px)',
                                color: '#6c757d',
                                maxWidth: '600px',
                                margin: '20px auto 0',
                                lineHeight: '1.6'
                            }}>
                                A comprehensive restaurant booking platform that revolutionizes how customers discover, book, and experience dining. Built with cutting-edge technology for seamless user experience.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Main Project Showcase */}
                <div className="row align-items-center gy-5">
                    {/* Project Image/Mockup */}
                    <div className="col-xl-6 col-lg-6">
                        <div className="project-mockup" style={{
                            position: 'relative',
                            textAlign: 'center'
                        }}>
                            {/* Main Device Mockup */}
                            <div style={{
                                position: 'relative',
                                display: 'inline-block',
                                maxWidth: '500px',
                                width: '100%'
                            }}>
                                <Image
                                    src="https://resos.com/wp-content/uploads/2025/01/resos-booking-schedule-pointing-left.svg"
                                    alt="Restaurant Booking App"
                                    width={800}
                                    height={800}
                                    style={{
                                        width: '100%',
                                        height: 'auto',
                                        borderRadius: '25px',
                                        boxShadow: '0 30px 60px rgba(0,0,0,0.15)',
                                        transform: 'perspective(1000px) rotateY(-15deg) rotateX(10deg)',
                                        transition: 'transform 0.3s ease'
                                    }}
                                    className="main-mockup"
                                />
                                
                                {/* Floating Dashboard Widget */}
                                <div style={{
                                    position: 'absolute',
                                    top: '20%',
                                    right: '-10%',
                                    width: '180px',
                                    zIndex: 3,
                                    animation: 'float 3s ease-in-out infinite'
                                }}>
                                    <Image
                                        src="https://resos.com/wp-content/uploads/2024/10/no-show-fees-reverse-1.png"
                                        alt="Analytics Dashboard"
                                        width={180}
                                        height={120}
                                        style={{
                                            width: '100%',
                                            height: 'auto',
                                            borderRadius: '15px',
                                            boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                                            background: 'white',
                                            padding: '10px'
                                        }}
                                    />
                                </div>

                                {/* Glowing effect */}
                                <div style={{
                                    position: 'absolute',
                                    top: '-20px',
                                    left: '-20px',
                                    right: '-20px',
                                    bottom: '-20px',
                                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                                    borderRadius: '35px',
                                    opacity: '0.1',
                                    zIndex: -1,
                                    filter: 'blur(20px)'
                                }}></div>
                            </div>
                        </div>
                    </div>

                    {/* Project Details */}
                    <div className="col-xl-6 col-lg-6">
                        <div className="project-content" style={{ paddingLeft: '40px' }}>
                            <div className="project-header mb-4">
                                <div style={{
                                    display: 'inline-block',
                                    padding: '8px 20px',
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    borderRadius: '25px',
                                    color: 'white',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    marginBottom: '20px'
                                }}>
                                    🍽️ Restaurant & Hospitality
                                </div>
                                <h2 style={{
                                    fontSize: 'clamp(28px, 4vw, 42px)',
                                    fontWeight: '700',
                                    color: '#2d3748',
                                    marginBottom: '20px',
                                    lineHeight: '1.2'
                                }}>
                                    TableReserve Pro
                                </h2>
                                <p style={{
                                    fontSize: 'clamp(16px, 2.5vw, 18px)',
                                    color: '#6c757d',
                                    lineHeight: '1.6',
                                    marginBottom: '30px'
                                }}>
                                    A sophisticated restaurant booking platform that connects food lovers with their favorite dining spots. Features include real-time availability, smart recommendations, and seamless payment integration.
                                </p>
                            </div>

                            {/* Project Features */}
                            <div className="project-features mb-4">
                                <div className="row gy-3">
                                    {projectFeatures.map((feature, index) => (
                                        <div key={index} className="col-12">
                                            <div style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '15px',
                                                padding: '15px',
                                                background: 'white',
                                                borderRadius: '12px',
                                                boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
                                                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                                            }}
                                            className="feature-item"
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.transform = 'translateY(-2px)';
                                                e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.transform = 'translateY(0)';
                                                e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.05)';
                                            }}>
                                                <div style={{
                                                    width: '40px',
                                                    height: '40px',
                                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                                    borderRadius: '10px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    flexShrink: 0
                                                }}>
                                                    <Image src={feature.icon} alt="icon" width={20} height={20} style={{ filter: 'brightness(0) invert(1)' }} />
                                                </div>
                                                <div>
                                                    <h5 style={{
                                                        fontSize: '16px',
                                                        fontWeight: '600',
                                                        color: '#2d3748',
                                                        margin: '0 0 5px 0'
                                                    }}>
                                                        {feature.title}
                                                    </h5>
                                                    <p style={{
                                                        fontSize: '14px',
                                                        color: '#6c757d',
                                                        margin: '0'
                                                    }}>
                                                        {feature.description}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* CTA Buttons */}
                            <div className="project-cta" style={{
                                display: 'flex',
                                gap: '15px',
                                flexWrap: 'wrap',
                                marginTop: '30px'
                            }}>
                                <Link href="/project/project-details" style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    padding: '15px 30px',
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    color: 'white',
                                    borderRadius: '12px',
                                    textDecoration: 'none',
                                    fontWeight: '600',
                                    fontSize: '16px',
                                    transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                    e.currentTarget.style.boxShadow = '0 10px 25px rgba(102, 126, 234, 0.3)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = 'none';
                                }}>
                                    View Live Demo
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                                        <path d="M11.6118 3.61182L10.8991 4.32454L14.0706 7.49603H0V8.50398H14.0706L10.8991 11.6754L11.6118 12.3882L16 7.99997L11.6118 3.61182Z"/>
                                    </svg>
                                </Link>
                                <Link href="/project" style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    padding: '15px 30px',
                                    background: 'white',
                                    color: '#667eea',
                                    border: '2px solid #667eea',
                                    borderRadius: '12px',
                                    textDecoration: 'none',
                                    fontWeight: '600',
                                    fontSize: '16px',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = '#667eea';
                                    e.currentTarget.style.color = 'white';
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = 'white';
                                    e.currentTarget.style.color = '#667eea';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}>
                                    View All Projects
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Add floating animation keyframes */}
            <style jsx>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-20px) rotate(2deg); }
                }
                .main-mockup:hover {
                    transform: perspective(1000px) rotateY(-10deg) rotateX(5deg) scale(1.02) !important;
                }
                @media (max-width: 768px) {
                    .project-content {
                        padding-left: 0 !important;
                        margin-top: 40px;
                    }
                    .main-mockup {
                        transform: none !important;
                    }
                    .main-mockup:hover {
                        transform: scale(1.02) !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default ProjectShowcase; 