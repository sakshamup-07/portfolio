import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Engineer</h4>
                <h5>Emplay</h5>
              </div>
              <h5 className="career-date">Nov 2026 – Present</h5>
            </div>
            <p>
              Working on frontend and backend with stack consisting Django , python , Angular,Langchain.Contributing to BotV3 of Zinger.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Open Source Contributor</h4>
                <h5>Social Winter of Code (SWOC)</h5>
              </div>
              <h5 className="career-date">
                <span>Nov 2026 - Present</span>
              </h5>
            </div>
            <p>
              Engaging with the open-source development ecosystem through
              collaborative software engineering, GitHub-based workflows, and
              community-driven projects. Focused on exploring real-world
              codebases, understanding software architecture, and contributing
              to code quality, feature development, and issue resolution.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Engineering Intern</h4>
                <h5>Lenskart</h5>
              </div>
              <h5 className="career-date">Feb 2026 - Aug 2026</h5>
            </div>
            <p>
              Built and maintained backend services that power order management, store operations, and system integrations. Worked with Java and Spring to deliver APIs and data flows that support retail and franchise operations.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>SuperContributor</h4>
                <h5>Hacktoberfest · Freelance</h5>
              </div>
              <h5 className="career-date">
                <span>Oct 2025</span>
              </h5>
            </div>
            <p>
              Contributed to open-source repositories participating in
              Hacktoberfest, working with Python and C++.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full-Stack Developer</h4>
                <h5>Pace Wisdom Solutions</h5>
              </div>
              <h5 className="career-date">Jun 2025 - Jul 2025</h5>
            </div>
            <p>
              Developed scalable MERN stack applications and optimized REST APIs using Node.js and MongoDB. Improved backend performance through efficient database queries and indexing. Automated deployments with GitHub Actions CI/CD and enhanced frontend performance using lazy loading and code splitting while working in an Agile/Scrum environment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
