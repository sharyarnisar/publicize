"use client"
import React from 'react';
import HeroBanner1 from './Components/HeroBanner/HeroBanner1';
import Brand1 from './Components/Brand/Brand1';
import About1 from './Components/About/About1';
import HowWork from './Components/HowWork/HowWork';
import ProjectShowcase from './Components/Project/ProjectShowcase';
import Choose1 from './Components/Choose/Choose1';
import Feature1 from './Components/Feature/Feature1';
import Counter1 from './Components/Counter/Counter1';
import Faq1 from './Components/Faq/Faq1';
import Testimonial from './Components/Testimonial/Testimonial';
import Feature2 from './Components/Feature/Feature2';
import Pricing1 from './Components/Pricing/Pricing1';
import Cta1 from './Components/Cta/Cta1';
import Blog1 from './Components/Blog/Blog1';

export default function Home() {
  return (
    <div>
            <HeroBanner1
                subtitle="<span>Innovation</span>Digital Transformation"
                title="Transforming Ideas into Powerful Software Solutions"
                content="At publicize IT, we deliver cutting-edge software development, cloud services, and digital transformation solutions that help businesses achieve their goals, streamline operations, and accelerate growth in today's competitive market."
                btnname="Get Started Now"
                btnurl="/contact"
                btntwo="Our Services"
                btn2url="/service"
                cusimg="/assets/images/logo/log.png"
                cusnumber="500+"
                cuscontent="Satisfied Clients"
                rating="4.9/5"
                ratingcon="Client Rating"
                img="/assets/images/intro/introThumb1_1.webp"
            />
            <Brand1 />   
            <About1
                img1="https://brighthub.casethemes.net/wp-content/uploads/2025/07/100-2.jpg"
                img2="/assets/images/about/aboutThumb1_2.png"
                subtitle="About publicize IT"
                title="Delivering Innovative Technology Solutions Since 2010"
                content="publicize IT specializes in developing custom software solutions that address unique business challenges. Our team of experienced developers, designers, and strategists work closely with clients to deliver high-quality, scalable products that drive business growth and operational efficiency."
                FeatureList={[
                    "Expert team of developers, designers and strategists",
                    "Custom solutions tailored to your business needs",
                    "Ongoing support and maintenance services",
                ]}                
                btnname="Learn More About Us"
                btnurl="/about"
            />  
            <ProjectShowcase />
            <Choose1
                subtitle="Our Advantages"
                title="Why Businesses Choose publicize IT"
                content="We combine technical expertise with business acumen to deliver solutions that not only meet your current needs but are also designed to scale with your business as it grows and evolves in the digital landscape."
                FeatureList={[
                    "Agile Development",
                    "Cloud-Native Solutions",
                ]} 
                FeatureList2={[
                    "24/7 Technical Support",
                    "Enterprise-Grade Security",
                ]}                 
                btnname="Explore Our Services"
                btnurl="/service"
            />
            <Feature1 /> 
            <Counter1 />
            {/* <Testimonial />   */}
            <Feature2 />
            {/* <Pricing1 />  */}
            <Cta1
                subtitle="Mobile Solutions"
                title="Experience publicize IT on the go with our mobile apps"
                content="Access our powerful tools and solutions anytime, anywhere. Our mobile applications are designed with the same attention to detail and performance as our web-based services."
                btnurl1="https://play.google.com/store"
                btnurl2="https://www.apple.com/store"
                img="/assets/images/cta/ctaThumb1_1.png"
            />     
                            
    </div>
  );
} 