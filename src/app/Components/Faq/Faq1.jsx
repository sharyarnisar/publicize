"use client"
import { useRef } from "react";
import SectionTitle from "../Common/SectionTitle";
import { useState } from "react";
import { useEffect } from "react";
import data from '../../Data/faq1.json';
import Image from "next/image";

const Faq1 = () => {

    const accordionContentRef = useRef(null);
    const [openItemIndex, setOpenItemIndex] = useState(-1);
    const [firstItemOpen, setFirstItemOpen] = useState(true);
  
    const handleItemClick = index => {
      if (index === openItemIndex) {
        setOpenItemIndex(-1);
      } else {
        setOpenItemIndex(index);
      }
    };
    useEffect(() => {
      if (firstItemOpen) {
        setOpenItemIndex(0);
        setFirstItemOpen(false);
      }
    }, [firstItemOpen]);

    const FaqContent = {
        Content:'Get answers to commonly asked questions about our services, technology solutions, and how publicize IT can help your business achieve its digital transformation goals.',
        img1:'https://brighthub.casethemes.net/wp-content/uploads/2025/07/step-3.jpg',
        img2:'https://brighthub.casethemes.net/wp-content/uploads/2025/07/step-2.jpg'
      }

    return (
        
        <section className="faq-section section-padding fix">
            <div className="container">
                <div className="faq-wrapper style1">
                    <div className="row gy-5 gy-xl-0 gx-60 d-flex align-items-start">
                        <div className="col-xl-6">
                            <div className="faq-content style1">
                                <div className="section-title">
                                    <SectionTitle
                                        SubTitle="FAQs"
                                        Title="Frequently Asked Questions"
                                    ></SectionTitle>                                    
                                    <p className="section-desc wow fadeInUp" data-wow-delay=".6s">{FaqContent.Content}</p>
                                </div>
                                <div className="faq-accordion">
                                    <div className="accordion" id="accordion">
                                    {data.slice(0,3).map((item, index)=>(
                                        <div key={index} className={`accordion-item mb-3 wow fadeInUp ${index === openItemIndex ? "active" : "" }`} data-wow-delay=".3s">
                                            <h5 onClick={() => handleItemClick(index)} className="accordion-header">
                                                <button className="accordion-button collapsed" type="button"
                                                    data-bs-toggle="collapse" data-bs-target="#faq1" aria-expanded="true"
                                                    aria-controls="faq1">
                                                    {item.title}
                                                </button>
                                            </h5>
                                            <div ref={accordionContentRef} id="faq1" className="accordion-collapse collapse" data-bs-parent="#accordion">
                                                <div className="accordion-body">
                                                {item.desc}
                                                </div>
                                            </div>
                                        </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-6">
                            <div className="faq-thumb" style={{ position: 'relative' }}>
                                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                    <Image 
                                        className="main-thumb wow fadeInUp" 
                                        src={FaqContent.img1} 
                                        alt="publicize IT customer support" 
                                        width={400} 
                                        height={350} 
                                        style={{ objectFit: 'contain', maxWidth: '100%', height: 'auto' }}
                                    />
                                </div>                              
                                <div className="absolute-thumb float-bob-x" style={{ 
                                    position: 'absolute', 
                                    top: '20%', 
                                    right: '10%', 
                                    zIndex: 2 
                                }}>
                                    <Image 
                                        src={FaqContent.img2} 
                                        alt="publicize IT services" 
                                        width={180} 
                                        height={200} 
                                        style={{ objectFit: 'contain', maxWidth: '100%', height: 'auto' }}
                                    /> 
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Faq1;