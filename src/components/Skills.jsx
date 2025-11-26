import React from "react";

const Skills = () => {
  return (
    <section className="p-5 bg-light" data-aos="fade-up">
      <h2 className="mb-4" id="skills" data-aos="fade-up" style={{textAlign:"center"}}>
          Skills
      </h2>
        <div style={{display: "flex",flexWrap: "wrap",justifyContent: "center",gap: "180px",}}>
          <a href="https://www.w3schools.com/html/" target="_blank" style={{color: "black"}}>
              <img data-aos="fade-up" src="https://tse1.mm.bing.net/th/id/OIP.wVbymUSb5UJZIqR3b64fAQHaHa?pid=Api&P=0&h=180" alt="HTML" style={{ width: "100px", height: "100px",margin:"10px" }}/>
          </a>
          <a href="https://www.w3schools.com/Css/" class="skill-icon-wrapper" target="_blank" style={{color: "black"}}>
            <img data-aos="fade-up" src="https://tse1.mm.bing.net/th/id/OIP.fBJ2R5Y0m_tQXUxdc0icPQHaKd?pid=Api&P=0&h=180" alt="CSS" style={{ width: "100px", height: "100px",margin:"10px" }}/>
          </a>
          <a href="https://javascript.info/" target="_blank" style={{color: "black"}}>
            <img data-aos="fade-up" src="https://vectorified.com/images/javascript-icon-36.png" alt="JavaScript" style={{ width: "100px", height: "100px",margin:"10px" }}/>
          </a>
          <a href="https://www.w3schools.com/react/" target="_blank" style={{color: "black"}}>
            <img data-aos="fade-up" src="https://tse1.mm.bing.net/th/id/OIP.K-4RqDC6zFrpAG31ayDDOgHaHa?pid=Api&P=0&h=180" alt="JAVA" style={{ width: "100px", height: "100px",margin:"10px" }}/>
          </a>
          <a href="https://www.mysql.com/" target="_blank" style={{color: "black"}}>
            <img data-aos="fade-up" src="https://tse4.mm.bing.net/th/id/OIP.JVt34lGxmm0GAGNNL_mwBgHaHa?pid=Api&P=0&h=180" alt="MySQL" style={{ width: "100px", height: "100px",margin:"10px" }}/>
          </a>
          <a href="https://www.java.com/" target="_blank" style={{color: "black"}}>
            <img data-aos="fade-up" src="https://logos-world.net/wp-content/uploads/2022/07/Java-Logo.jpg" alt="JAVA" style={{ width: "100px", height: "100px",margin:"10px" }}/>
          </a>
          <a href="https://spring.io/projects/spring-boot" target="_blank" style={{color: "black"}}>
            <img data-aos="fade-up" src="https://trellat.es/wp-content/uploads/spring-boot-logo.png" alt="JAVA" style={{ width: "100px", height: "100px",margin:"10px" }}/>
          </a>
        </div>

    </section>
  );
};

export default Skills;
