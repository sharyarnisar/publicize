"use client"
import Slider from "react-slick";
import Image from "next/image";
import Link from "next/link";

const ProjectDetails = () => {

    const settings = {
        dots: false,
        infinite: true,
        speed: 2000,
        slidesToShow: 5,
        slidesToScroll: 1,
        arrows: false,
        swipeToSlide: true,
        autoplay: true,
        autoplaySpeed: 2000,             
        responsive: [
          {
            breakpoint: 1399,
            settings: {
              slidesToShow: 4,
            }
          },
          {
            breakpoint: 1199,
            settings: {
              slidesToShow: 3,
            }
          },{
            breakpoint: 575,
            settings: {
              slidesToShow: 1,
            }
          }
        ]
      }; 

    // Restaurant booking project gallery images
    const projectGallery = [
        {
            img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2047&q=80"
        },
        {
            img: "https://images.unsplash.com/photo-1559329007-40df8de8c4dd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
        },
        {
            img: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
        },
        {
            img: "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2131&q=80"
        },
        {
            img: "https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80"
        },
        {
            img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80"
        }
    ];

    const techStack = [
        { name: "React.js", icon: "⚛️", category: "Frontend" },
        { name: "Node.js", icon: "🟢", category: "Backend" },
        { name: "MongoDB", icon: "🍃", category: "Database" },
        { name: "AWS", icon: "☁️", category: "Cloud" },
        { name: "Stripe", icon: "💳", category: "Payment" },
        { name: "Socket.io", icon: "🔌", category: "Real-time" }
    ];

    const projectStats = [
        { number: "100K+", label: "Reservations Made" },
        { number: "500+", label: "Restaurant Partners" },
        { number: "4.8/5", label: "Customer Rating" },
        { number: "25%", label: "Revenue Increase" }
    ];

    return (
        <>
        {/* Quick Demo Button - Fixed Position */}
        <div style={{
            position: 'fixed',
            bottom: '30px',
            right: '30px',
            zIndex: 1000
        }}>
            <Link href="/demo" style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '15px 25px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                borderRadius: '50px',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '16px',
                boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)',
                transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 15px 40px rgba(102, 126, 234, 0.4)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.3)';
            }}>
                🚀 Quick Demo
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M11.6118 3.61182L10.8991 4.32454L14.0706 7.49603H0V8.50398H14.0706L10.8991 11.6754L11.6118 12.3882L16 7.99997L11.6118 3.61182Z"/>
                </svg>
            </Link>
        </div>

        <section className="project-details-section section-padding fix">
            <div className="project-details-container-wrapper">
                <div className="container">
                    <div className="project-details-wapper">
                        <div className="row">
                            <div className="col-12">
                                <div className="main-thumb">
                                <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" alt="Restaurant interior" style={{ borderRadius: '15px', width: '100%', height: '400px', objectFit: 'cover' }} />
                                </div>
                            </div>
                            <div className="col-xl-4 col-md-6">
                                <div className="fancy-box style4">
                                    <div className="content">
                                        <h5>Industry</h5>
                                        <p className="text">Restaurant & Hospitality</p>
                                    </div>
                                    <div className="icon-box style2">
                                    <Image src="/assets/images/icon/projectDetailsIcon1_1.svg" alt="img" width={49} height={49}   />
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-4 col-md-6">
                                <div className="fancy-box style4">
                                    <div className="content">
                                        <h5>Platform</h5>
                                        <p className="text">Web & Mobile App</p>
                                    </div>
                                    <div className="icon-box style2">
                                    <Image src="/assets/images/icon/projectDetailsIcon1_2.svg" alt="img" width={37} height={54}   />
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-4 col-md-6">
                                <div className="fancy-box style4">
                                    <div className="content">
                                        <h5>Timeline</h5>
                                        <p className="text">6 Months Development</p>
                                    </div>
                                    <div className="icon-box style2">
                                    <Image src="/assets/images/icon/projectDetailsIcon1_3.svg" alt="img" width={50} height={42}   />
                                    </div>
                                </div>
                            </div>

                            {/* Project Statistics */}
                            <div className="col-12 mt-5">
                                <div className="row">
                                    {projectStats.map((stat, index) => (
                                        <div key={index} className="col-xl-3 col-lg-3 col-md-6 col-sm-6 mb-4">
                                            <div style={{
                                                background: 'linear-gradient(135deg, #f8f9ff 0%, #e8f2ff 100%)',
                                                padding: '30px 20px',
                                                borderRadius: '15px',
                                                textAlign: 'center',
                                                border: '1px solid rgba(102, 126, 234, 0.1)'
                                            }}>
                                                <div style={{
                                                    fontSize: '2.5rem',
                                                    fontWeight: '700',
                                                    color: '#667eea',
                                                    marginBottom: '10px'
                                                }}>
                                                    {stat.number}
                                                </div>
                                                <div style={{
                                                    fontSize: '14px',
                                                    color: '#6c757d',
                                                    fontWeight: '500'
                                                }}>
                                                    {stat.label}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="single-desc">
                                <div className="row gy-5">
                                    <div className="col-12">
                                        <h3 className="single-desc-title">
                                            Project Description
                                        </h3>
                                        <p className="text1">
                                            TableReserve Pro is a comprehensive restaurant booking platform that revolutionizes the dining experience for both customers and restaurant owners. The platform seamlessly connects food enthusiasts with their favorite dining spots while providing restaurants with powerful management tools to optimize their operations.
                                        </p>

                                        <p className="text2">
                                            Built with cutting-edge technology, the platform features real-time table availability, smart menu integration, customer review systems, and secure payment processing. The intuitive interface ensures a smooth booking experience across all devices, from initial restaurant discovery to post-dining feedback.
                                        </p>

                                    </div>
                                </div>
                            </div>

                            {/* Technology Stack */}
                            <div className="col-12">
                                <div className="single-desc">
                                    <h3 className="single-desc-title">
                                        Technology Stack
                                    </h3>
                                    <div className="row gy-3">
                                        {techStack.map((tech, index) => (
                                            <div key={index} className="col-xl-2 col-lg-3 col-md-4 col-sm-6">
                                                <div style={{
                                                    background: 'white',
                                                    padding: '20px 15px',
                                                    borderRadius: '12px',
                                                    textAlign: 'center',
                                                    border: '1px solid #e9ecef',
                                                    transition: 'all 0.3s ease'
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.currentTarget.style.transform = 'translateY(-5px)';
                                                    e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.style.transform = 'translateY(0)';
                                                    e.currentTarget.style.boxShadow = 'none';
                                                }}>
                                                    <div style={{
                                                        fontSize: '2rem',
                                                        marginBottom: '10px'
                                                    }}>
                                                        {tech.icon}
                                                    </div>
                                                    <div style={{
                                                        fontSize: '14px',
                                                        fontWeight: '600',
                                                        color: '#2d3748',
                                                        marginBottom: '5px'
                                                    }}>
                                                        {tech.name}
                                                    </div>
                                                    <div style={{
                                                        fontSize: '12px',
                                                        color: '#6c757d'
                                                    }}>
                                                        {tech.category}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="testimonial-wrap">
                                <div className="row gy-5">
                                    <div className="col-xl-12">
                                        <div className="testimonial-card">
                                            <div className="tesimonial-content">
                                                <div className="icon">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="53" height="38"
                                                        viewBox="0 0 53 38" fill="none">
                                                        <path
                                                            d="M52.5 23.4375C52.5 31.207 46.207 37.5 38.4375 37.5H37.5C35.4258 37.5 33.75 35.8242 33.75 33.75C33.75 31.6758 35.4258 30 37.5 30H38.4375C42.0586 30 45 27.0586 45 23.4375V22.5H37.5C33.3633 22.5 30 19.1367 30 15V7.5C30 3.36328 33.3633 0 37.5 0H45C49.1367 0 52.5 3.36328 52.5 7.5V11.25V15V23.4375ZM22.5 23.4375C22.5 31.207 16.207 37.5 8.4375 37.5H7.5C5.42578 37.5 3.75 35.8242 3.75 33.75C3.75 31.6758 5.42578 30 7.5 30H8.4375C12.0586 30 15 27.0586 15 23.4375V22.5H7.5C3.36328 22.5 0 19.1367 0 15V7.5C0 3.36328 3.36328 0 7.5 0H15C19.1367 0 22.5 3.36328 22.5 7.5V11.25V15V23.4375Z"
                                                            fill="#7444FD" />
                                                    </svg>
                                                </div>
                                                <p className="text3">
                                                    "TableReserve Pro transformed our restaurant operations completely. We've seen a 40% increase in reservations and significantly reduced no-shows. The platform's analytics help us make data-driven decisions daily."
                                                </p>
                                            </div>
                                            <div className="testimonial-author">
                                                – MARIA RODRIGUEZ, RESTAURANT OWNER
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="single-desc2">
                                <div className="row gy-5">
                                    <div className="col-12">
                                        <h3 className="single-desc-title">
                                            Key Features & Results
                                        </h3>
                                        <p className="text1">
                                            The platform includes advanced features such as AI-powered table optimization, dynamic pricing based on demand, integration with popular food delivery services, and comprehensive analytics dashboards. Restaurant managers can track customer preferences, peak hours, and revenue patterns in real-time.
                                        </p>

                                        <p className="text2">
                                            Since launch, TableReserve Pro has facilitated over 100,000 successful reservations, partnered with 500+ restaurants, and maintained a 4.8/5 customer satisfaction rating. The platform has reduced average booking time from 5 minutes to under 30 seconds while increasing restaurant revenue by an average of 25%.
                                        </p>

                                    </div>
                                </div>
                            </div>

                            {/* Call to Action Section */}
                            <div className="col-12">
                                <div style={{
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    padding: '60px 40px',
                                    borderRadius: '20px',
                                    textAlign: 'center',
                                    color: 'white',
                                    margin: '40px 0'
                                }}>
                                    <h2 style={{
                                        fontSize: '2.5rem',
                                        fontWeight: '700',
                                        marginBottom: '20px'
                                    }}>
                                        Ready to Transform Your Restaurant?
                                    </h2>
                                    <p style={{
                                        fontSize: '1.1rem',
                                        marginBottom: '30px',
                                        opacity: '0.9'
                                    }}>
                                        Join 500+ restaurants already using TableReserve Pro to boost their business
                                    </p>
                                    <div style={{
                                        display: 'flex',
                                        gap: '20px',
                                        justifyContent: 'center',
                                        flexWrap: 'wrap'
                                    }}>
                                        <Link href="/contact" style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '10px',
                                            padding: '15px 30px',
                                            background: 'white',
                                            color: '#667eea',
                                            borderRadius: '12px',
                                            textDecoration: 'none',
                                            fontWeight: '600',
                                            fontSize: '16px',
                                            transition: 'all 0.3s ease'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.transform = 'translateY(-2px)';
                                            e.currentTarget.style.boxShadow = '0 10px 25px rgba(255,255,255,0.2)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.transform = 'translateY(0)';
                                            e.currentTarget.style.boxShadow = 'none';
                                        }}>
                                            Get Started Now
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                                                <path d="M11.6118 3.61182L10.8991 4.32454L14.0706 7.49603H0V8.50398H14.0706L10.8991 11.6754L11.6118 12.3882L16 7.99997L11.6118 3.61182Z"/>
                                            </svg>
                                        </Link>
                                        <Link href="/project" style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '10px',
                                            padding: '15px 30px',
                                            background: 'transparent',
                                            color: 'white',
                                            border: '2px solid white',
                                            borderRadius: '12px',
                                            textDecoration: 'none',
                                            fontWeight: '600',
                                            fontSize: '16px',
                                            transition: 'all 0.3s ease'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.background = 'white';
                                            e.currentTarget.style.color = '#667eea';
                                            e.currentTarget.style.transform = 'translateY(-2px)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.background = 'transparent';
                                            e.currentTarget.style.color = 'white';
                                            e.currentTarget.style.transform = 'translateY(0)';
                                        }}>
                                            View All Projects
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            <div className="slider-area projectSliderThree">
                                <div className="swiper gt-slider" id="projectSliderThree" >
                                    
                                    <div className="swiper-wrapper cs_slider_gap_301">
                                    <Slider {...settings}>
                                    {projectGallery.map((item, index)=>(
                                        <div key={index} className="swiper-slide">
                                            <div className="project-thumb" style={{ borderRadius: '15px', overflow: 'hidden' }}>
                                            <img src={item.img} alt="Restaurant booking platform" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                                            </div>
                                        </div>
                                              ))}
                                            </Slider>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        </>
    );
};

export default ProjectDetails;