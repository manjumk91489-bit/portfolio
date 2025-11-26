import React from "react";

const Experience = () => {
  return (
    <section id="experience" data-aos="fade-up" style={{margin:"20px"}} className="py-5 bg-light">
      <h2 className="mb-4" style={{ textAlign: "center" }}>
        Experience
      </h2>
      <div className="container">
        {/* Company Experience */}
        <div className="experience-item mb-5">
            <h3>Internship : BHEL
                <a href="https://www.bhel.com/" target="_blank" style={{color:"black"}}>
                    <img src="https://www.tribuneindia.com/sortd-service/imaginary/v22-01/jpg/large/high?url=dGhldHJpYnVuZS1zb3J0ZC1wcm8tcHJvZC1zb3J0ZC9tZWRpYTUyZDgxZWEwLTFkY2EtMTFmMC1iY2RjLTBmZmVkNTI2NGUxZS5qcGc=" alt="BHEL" style={{width:"100px",height:"100px",margin:"20px"}}/>
                </a>
            </h3>
          <p><strong>Duration:</strong> Jul 2024 - Aug 2024</p>
          <p className="justified-text">
            During my internship at Bharat Heavy Electricals Limited (BHEL) – Solar Business Division, I gained in-depth exposure 
            to the industrial processes involved in manufacturing Solar Photovoltaic (SPV) modules and related power-electronic 
            equipment. I learned the functional workflow of key solar products such as inverters, junction boxes, charge controllers,
             and control panels, while observing real-time shop-floor operations including assembly procedures, quality checks, and
              safety practices. I also analyzed production methodologies, documented system functions, and prepared structured 
              presentations on product architecture and process flow as part of my internship deliverables. Through continuous 
              interaction with engineers and domain experts, I developed a strong understanding of industrial standards, 
              error-prevention techniques, and large-scale solar power system implementation. This experience helped me bridge academic 
              concepts with practical engineering applications, strengthening my technical foundation in electronics, communication 
              systems, and renewable energy technologies.
          </p>
        </div>

        {/* Internship Certification Letter */}
        <div className="certification">
          <h4>Internship Certification</h4>
          <a
            href="/Internship_certificate.pdf"
            download="Internship_Certificate.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/internship_certificate_preview.png"
              alt="Internship Certification Letter"
              style={{ width: "300px", cursor: "pointer" }}
            />
          </a>
          <p>Click the certificate to download.</p>
        </div>

        <div className="experience-item mb-5">
            <h3>Internship : KodNest Academy
                <a href="https://www.shiksha.com/provider/kodnest-226359" target="_blank" style={{color:"black"}}>
                    <img src="https://img77.uenicdn.com/image/upload/v1576859496/business/2339bef2-8395-45e2-b334-5a1f9bac82ff/Kodnest-Logo-2png.png" alt="KodNest" style={{width:"100px",height:"100px",margin:"20px"}}/>
                </a>
            </h3>
          <p><strong>Duration:</strong> Apr 2025 - Dec 2025</p>
          <p className="justified-text">
            I am a dedicated Full Stack Java Developer trained at KodNest Academy, where I gained strong hands-on experience in
             building end-to-end web applications using modern Java technologies. My skill set covers Core Java, Advanced Java, 
             JDBC, Servlets, JSP, Hibernate, Spring, and Spring Boot for backend development, along with HTML, CSS, JavaScript, 
             React, and RESTful APIs for frontend integration. Throughout my training, I worked on real-time projects that
              involved designing scalable backend architectures, implementing authentication, connecting applications with 
              MySQL databases, and deploying applications using industry-standard tools. I am confident in developing clean, 
              efficient, and maintainable code, solving complex problems, and delivering full-stack solutions that align with 
              industry practices.
          </p>
        </div>
        
      </div>
    </section>
  );
};

export default Experience;
