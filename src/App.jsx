import "./App.css";
import ciscoImg from "./assets/Cisco_logo.png";
import airtelImg from "./assets/Airtel_logo.png";

function BasicDetails() {
  return (
    <li id="basic-details">
      <h1>Akhil Reddy Vemireddy</h1>
      <h2>Software Developer</h2>

      <div id="contact-row">
        <span>📍 Irving, TX</span>
        <span>📞 940-999-8868</span>
        <span>📧 akhilreddy111276@gmail.com</span>
        <span>🌐 https://www.linkedin.com/in/akhilreddyvemireddy-software-engineer/ </span>
      </div>
    </li>
  );
}

function Education() {
  return (
    <div id="education-box">
      <h1>Education</h1>

      <div className="edu-entry">
        <h3>Master of Science in Information System Technologies</h3>
        <p className="edu-school">Wilmington University</p>
        <p className="edu-year">2022 – 2024</p>
        <p className="edu-gpa">GPA: 3.84</p>
      </div>
    </div>
  );
}


function ProfessionalSummary() {
  return (
    <div id="professional-summary">
       <h1>About</h1>
      <p>
        Results-driven Full-Stack Developer with over 3 years of professional
        experience spanning telecommunications, enterprise software, and
        cloud-based infrastructure. Skilled in designing, developing, and
        deploying end-to-end web applications using Java, Spring Boot, Angular,
        React.js, and AWS. Demonstrated expertise in building RESTful APIs,
        optimizing database performance, and implementing CI/CD pipelines for
        continuous integration and deployment. Adept at Agile methodologies,
        DevOps automation, and cross-functional collaboration to deliver
        high-quality, scalable, and secure applications.
      </p>
    </div>
  );
}

function TechnicalSkills() {
  return (
    <div id="tech-skills">
      <h1>Technical Skills</h1>

      <p>
        <strong>Languages:</strong> Java, J2EE, JSP, Servlets, JDBC, Spring, C, C++, C#, Python, SQL, PL/SQL.  
        <br /><br />

        <strong>Web & UI:</strong> HTML5, CSS3, Bootstrap, JavaScript, jQuery, Angular (JS–9), React.js, Redux, TypeScript, Node.js.  
        <br /><br />

        <strong>Frameworks:</strong> Spring Boot, Spring MVC, Spring Cloud, Spring Batch, Hibernate, JPA, Struts.  
        <br /><br />

        <strong>Databases:</strong> Oracle, SQL Server, MySQL, PostgreSQL, MongoDB, Neo4j, Cassandra, DynamoDB.  
        <br /><br />

        <strong>Cloud:</strong> AWS (EC2, Lambda, S3, RDS, VPC, IAM), Azure AD, PCF.  
        <br /><br />

        <strong>DevOps & Tools:</strong> Docker, Kubernetes, Jenkins, Maven, CI/CD, Swagger, Ansible, APIGEE, Selenium, Cucumber, TestNG.  
        <br /><br />

        <strong>Version Control:</strong> Git, Bitbucket, SVN, CVS.  
        <br /><br />

        <strong>Methodologies:</strong> Agile, Scrum, TDD, Waterfall, UML, Design Patterns.
      </p>
    </div>
  );
}


function Positions(props) {
  return (
    <div className="position-item">
      <img src={props.image} alt={props.title} />
      <h3>{props.title}</h3>
      <p className="exp-date">{props.description}</p>
      <p className="exp-details">{props.responsibilities}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <main>

        {/* Personal Info Section */}
        <section id="Positions">
          <BasicDetails />
          <Education/>
          <ProfessionalSummary />
          <TechnicalSkills />
        </section>

        {/* Single Experience Box */}
        <div id="experience-box">
          <h1>Experience</h1>

          <div className="experience-entry">
            <Positions
              title="Software Engineer"
              description="JUNE 2023- PRESENT | Irving, Texas, US"
              responsibilities="Designed and developed microservice-based web applications using Spring Boot, Java 8, and React.js, improving scalability and performance. Built and maintained RESTful APIs for secure data exchange across distributed systems, integrating with AWS Lambda, RDS, and S3. Created interactive and responsive UI components with React.js, Redux, and TypeScript, enhancing user experience and accessibility. Developed CI/CD pipelines using Jenkins, Docker, and Kubernetes, reducing deployment time by 40%. Monitored applications with AWS CloudWatch and implemented IAM and CloudTrail for security and compliance. Conducted unit testing, code reviews, and participated in Agile sprint planning, ensuring timely delivery of high-quality features. Led the migration from monolithic to microservice architecture, improving scalability and fault tolerance."
              image={ciscoImg}
            />
          </div>

          <div className="experience-entry">
            <Positions
              title="Software Engineer"
              description="JULY 2020- JULY 2022 | Hyderabad, Telangana, IN"
              responsibilities="Developed enterprise-grade applications using Java, Spring MVC, and Hibernate, supporting large-scale telecom operations. Implemented SOAP and RESTful web services for system integration and third-party data exchange. Built responsive frontend components using Angular 8, Bootstrap, and JavaScript, improving performance and UX by 25%. Optimized SQL and PL/SQL queries and data access layers using Hibernate ORM for faster database interactions. Automated build and deployment processes using Jenkins, achieving consistent integration across dev and QA environments. Collaborated with cross-functional teams using Agile Scrum, managed tasks via JIRA, and ensured continuous delivery. Used Git for version control, maintaining clean branching strategies and improving collaborative workflows."
              image={airtelImg}
            />
          </div>
        </div>
        </main>
    </div>
  );
}


export default App;
