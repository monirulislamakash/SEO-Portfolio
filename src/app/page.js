import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      {/* Navigation */}
      <nav className={styles.nav}>
        <div className={styles.navContainer}>
          <a href="#home" className={styles.logo}>Reaz Farazi</a>
          <div className={styles.navLinks}>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#expertise">Expertise</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Hello I'm <span className={styles.gradient}>Reaz Farazi</span>
          </h1>
          <p className={styles.heroSubtitle}>Digital Marketing & SEO Expert</p>
          <p className={styles.heroDescription}>
            Transforming businesses through strategic digital marketing and proven SEO techniques. 
            Helping brands achieve higher rankings, increased visibility, and sustainable growth.
          </p>
          <div className={styles.ctas}>
            <a href="#contact" className={styles.primary}>Get Started</a>
            <a href="#services" className={styles.secondary}>View Services</a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>About Me</h2>
          <div className={styles.aboutContent}>
            <p className={styles.aboutText}>
              I'm Reaz Farazi, a passionate digital marketing expert specializing in Search Engine Optimization (SEO). 
              With years of experience in the digital marketing landscape, I help businesses establish a strong online 
              presence and achieve their marketing goals.
            </p>
            <p className={styles.aboutText}>
              My approach combines data-driven strategies with creative solutions to deliver measurable results. 
              Whether you're looking to improve your search engine rankings, increase organic traffic, or enhance 
              your overall digital marketing performance, I'm here to help you succeed.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Services</h2>
          <div className={styles.servicesGrid}>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>🔍</div>
              <h3 className={styles.serviceTitle}>SEO Optimization</h3>
              <p className={styles.serviceDescription}>
                Comprehensive SEO audits, keyword research, on-page and off-page optimization to boost your search rankings.
              </p>
            </div>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>📈</div>
              <h3 className={styles.serviceTitle}>Content Marketing</h3>
              <p className={styles.serviceDescription}>
                Strategic content creation and optimization that engages your audience and drives organic traffic.
              </p>
            </div>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>🎯</div>
              <h3 className={styles.serviceTitle}>Digital Strategy</h3>
              <p className={styles.serviceDescription}>
                Custom digital marketing strategies tailored to your business goals and target audience.
              </p>
            </div>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>📊</div>
              <h3 className={styles.serviceTitle}>Analytics & Reporting</h3>
              <p className={styles.serviceDescription}>
                Detailed performance tracking and insights to measure ROI and optimize your marketing efforts.
              </p>
            </div>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>🔗</div>
              <h3 className={styles.serviceTitle}>Link Building</h3>
              <p className={styles.serviceDescription}>
                High-quality backlink acquisition strategies to improve domain authority and search visibility.
              </p>
            </div>
            <div className={styles.serviceCard}>
              <div className={styles.serviceIcon}>⚡</div>
              <h3 className={styles.serviceTitle}>Technical SEO</h3>
              <p className={styles.serviceDescription}>
                Website optimization, speed improvements, and technical fixes to enhance search engine crawling and indexing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Areas of Expertise</h2>
          <div className={styles.expertiseGrid}>
            <div className={styles.expertiseItem}>
              <h4>Keyword Research & Analysis</h4>
              <div className={styles.progressBar}>
                <div className={styles.progressFill} style={{width: '95%'}}></div>
              </div>
            </div>
            <div className={styles.expertiseItem}>
              <h4>On-Page SEO</h4>
              <div className={styles.progressBar}>
                <div className={styles.progressFill} style={{width: '92%'}}></div>
              </div>
            </div>
            <div className={styles.expertiseItem}>
              <h4>Off-Page SEO</h4>
              <div className={styles.progressBar}>
                <div className={styles.progressFill} style={{width: '90%'}}></div>
              </div>
            </div>
            <div className={styles.expertiseItem}>
              <h4>Content Strategy</h4>
              <div className={styles.progressBar}>
                <div className={styles.progressFill} style={{width: '88%'}}></div>
              </div>
            </div>
            <div className={styles.expertiseItem}>
              <h4>Local SEO</h4>
              <div className={styles.progressBar}>
                <div className={styles.progressFill} style={{width: '85%'}}></div>
              </div>
            </div>
            <div className={styles.expertiseItem}>
              <h4>Performance Analytics</h4>
              <div className={styles.progressBar}>
                <div className={styles.progressFill} style={{width: '93%'}}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Get In Touch</h2>
          <p className={styles.contactDescription}>
            Ready to boost your online presence? Let's discuss how I can help your business grow.
          </p>
          <div className={styles.contactInfo}>
            <div className={styles.contactItem}>
              <div className={styles.contactIcon}>📧</div>
              <div>
                <h4>Email</h4>
                <a href="mailto:reazfarazi5@gmail.com">reazfarazi5@gmail.com</a>
              </div>
            </div>
            <div className={styles.contactItem}>
              <div className={styles.contactIcon}>💼</div>
              <div>
                <h4>LinkedIn</h4>
                <a href="https://www.linkedin.com/in/reaz-farazi-92094a310/" target="_blank" rel="noopener noreferrer">linkedin.com/in/reaz-farazi-92094a310</a>
              </div>
            </div>
            <div className={styles.contactItem}>
              <div className={styles.contactIcon}>📞</div>
              <div>
                <h4>Call</h4>
                <a href="tel:+8801783342499">+880 1783 342 499</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.container}>
          <p>&copy; {new Date().getFullYear()} Reaz Farazi. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
