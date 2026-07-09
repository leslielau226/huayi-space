import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { heroThemes, process, projects, services } from "./data/projects.js";

const navItems = [
  ["01", "项目案例", "projects"],
  ["02", "关于我们", "studio"],
  ["03", "设计服务", "services"],
  ["04", "设计流程", "process"],
  ["05", "联系咨询", "contact"],
];

function scrollToId(id) {
  const target = document.getElementById(id);
  if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
}

function IconButton({ children, className = "", ...props }) {
  return (
    <button className={`icon-button ${className}`} {...props}>
      {children}
    </button>
  );
}

function Navbar({ onNavigate }) {
  const [open, setOpen] = useState(false);

  const navigate = (id) => {
    setOpen(false);
    onNavigate("home");
    window.setTimeout(() => scrollToId(id), 30);
  };

  return (
    <header className="navbar">
      <button className="brand" onClick={() => navigate("top")} aria-label="回到首页">
        <span>华宜空间</span>
        <small>高端住宅设计事务所</small>
      </button>

      <nav className="nav-links" aria-label="主导航">
        {navItems.map(([number, label, id]) => (
          <button key={id} onClick={() => navigate(id)}>
            <span>{number}</span>
            {label}
          </button>
        ))}
      </nav>

      <button className="consult-button" onClick={() => navigate("contact")}>
        预约设计咨询
        <ArrowUpRight size={16} strokeWidth={1.5} />
      </button>

      <IconButton className="menu-button" onClick={() => setOpen(true)} aria-label="打开导航">
        <Menu size={24} strokeWidth={1.4} />
      </IconButton>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-panel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="mobile-panel-inner">
              <IconButton onClick={() => setOpen(false)} aria-label="关闭导航">
                <X size={24} strokeWidth={1.4} />
              </IconButton>
              {navItems.map(([number, label, id]) => (
                <button key={id} onClick={() => navigate(id)}>
                  <span>{number}</span>
                  {label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero({ onOpenProject }) {
  const [active, setActive] = useState(0);
  const theme = heroThemes[active];
  const project = projects[0];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % heroThemes.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="top" className="hero">
      <div className="hero-media" aria-hidden="true">
        {heroThemes.map((item, index) => (
          <img
            key={item.id}
            src={item.image}
            alt=""
            className={index === active ? "is-active" : ""}
            fetchPriority={index === 0 ? "high" : "auto"}
          />
        ))}
      </div>
      <div className="hero-gradient" />
      <div className="hero-grid">
        <div className="theme-switcher" aria-label="空间主题">
          {heroThemes.map((item, index) => (
            <button
              key={item.id}
              className={index === active ? "is-current" : ""}
              onClick={() => setActive(index)}
            >
              <span>
                {item.number} / {item.title}
              </span>
              <small>{item.subtitle}</small>
            </button>
          ))}
        </div>

        <motion.div
          key={theme.id}
          className="hero-title"
          initial={{ y: 46, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", damping: 24, stiffness: 90, mass: 0.9 }}
        >
          <h1>{theme.statement}</h1>
          <p>{theme.caption}</p>
        </motion.div>

        <div className="hero-copy">
          <p>{theme.body}</p>
        </div>

        <aside className="project-meta">
          <span>
            {project.type} / {project.year}
          </span>
          <strong>{project.title}</strong>
          <button onClick={() => onOpenProject(project.id)}>
            查看项目
            <ArrowUpRight size={17} strokeWidth={1.5} />
          </button>
        </aside>
      </div>
    </section>
  );
}

function FeaturedProjects({ onOpenProject }) {
  const project = projects[0];

  return (
    <section id="projects" className="selected-section">
      <div className="section-heading">
        <h2>精选项目</h2>
        <span>SELECTED PROJECTS</span>
        <button onClick={() => onOpenProject(project.id)}>
          查看全部项目
          <ArrowUpRight size={16} strokeWidth={1.4} />
        </button>
      </div>

      <div className="featured-layout">
        <div className="featured-index">
          <span>01</span>
          <strong>{project.title}</strong>
          <small>{project.type}</small>
          <small>{project.year}</small>
        </div>
        <button className="featured-image" onClick={() => onOpenProject(project.id)}>
          <img src={project.coverImage} alt={`${project.title} 餐厨空间`} loading="lazy" />
        </button>
      </div>
    </section>
  );
}

function Studio() {
  return (
    <section id="studio" className="studio-section">
      <p className="eyebrow">STUDIO PHILOSOPHY</p>
      <h2>
        设计空间，
        <br />
        也设计生活方式。
      </h2>
      <div className="studio-copy">
        <p>
          华宜空间关注住宅中真正被长期使用的部分：光线进入的方式、动线停留的节奏、材质与身体的距离，以及家人在日常中自然发生的关系。
        </p>
        <p>
          我们将项目资料、空间图像与设计说明归档为持续增长的案例系统，让每一个完成的家都成为品牌语言的一部分。
        </p>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="list-section">
      <div className="section-kicker">
        <span>设计服务</span>
        <small>SERVICES</small>
      </div>
      <div className="service-list">
        {services.map((service, index) => (
          <div key={service} className="service-row">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{service}</strong>
            <ArrowUpRight size={18} strokeWidth={1.2} />
          </div>
        ))}
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="process-section">
      <div className="section-kicker">
        <span>设计流程</span>
        <small>PROCESS</small>
      </div>
      <div className="process-grid">
        {process.map(([number, title, text]) => (
          <article key={number}>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <img src={projects[0].gallery[1]} alt="华宜空间住宅客厅夜景" loading="lazy" />
      <div className="contact-overlay" />
      <div className="contact-content">
        <span>CONTACT</span>
        <h2>
          一起创造
          <br />
          理想的家。
        </h2>
        <button>
          开始一个项目
          <ArrowUpRight size={18} strokeWidth={1.4} />
        </button>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <span>华宜空间</span>
      <span>High-End Residential Interior Design Studio</span>
      <span>2026</span>
    </footer>
  );
}

function ProjectDetail({ project, onBack }) {
  const materialGroups = useMemo(
    () => [
      ["材质", project.materials.join(" / ")],
      ["色彩", "近黑、暖白、深木、黄铜、酒红点缀"],
      ["关键词", project.keywords.join(" / ")],
    ],
    [project],
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <main className="project-page">
      <button className="back-button" onClick={onBack}>
        返回首页
      </button>
      <section className="project-hero">
        <img src={project.heroImage} alt={`${project.title} 客厅`} />
        <div className="project-hero-overlay" />
        <div>
          <span>{project.type}</span>
          <h1>{project.title}</h1>
        </div>
      </section>

      <section className="project-info">
        <div>
          <span>项目名称</span>
          <strong>{project.title}</strong>
        </div>
        <div>
          <span>地点</span>
          <strong>{project.location}</strong>
        </div>
        <div>
          <span>面积</span>
          <strong>{project.area}</strong>
        </div>
        <div>
          <span>年份</span>
          <strong>{project.year}</strong>
        </div>
        <div>
          <span>风格</span>
          <strong>{project.style}</strong>
        </div>
      </section>

      <section className="project-concept">
        <span>CONCEPT</span>
        <p>{project.concept}</p>
      </section>

      <section className="magazine-gallery" aria-label="项目图库">
        {project.gallery.map((image, index) => (
          <figure key={image} className={`gallery-item item-${(index % 5) + 1}`}>
            <img src={image} alt={`${project.title} 空间图 ${index + 1}`} loading="lazy" />
          </figure>
        ))}
      </section>

      <section className="material-story">
        <div className="section-kicker">
          <span>材质故事</span>
          <small>MATERIAL STORY</small>
        </div>
        <div className="material-list">
          {materialGroups.map(([label, value]) => (
            <div key={label}>
              <span>{label}</span>
              <p>{value}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function Home({ onOpenProject }) {
  return (
    <main>
      <Hero onOpenProject={onOpenProject} />
      <FeaturedProjects onOpenProject={onOpenProject} />
      <Studio />
      <Services />
      <Process />
      <Contact />
      <Footer />
    </main>
  );
}

export function App() {
  const [view, setView] = useState("home");
  const selectedProject = projects[0];

  return (
    <>
      <Navbar onNavigate={setView} />
      <AnimatePresence mode="wait">
        {view === "project" ? (
          <motion.div key="project" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <ProjectDetail project={selectedProject} onBack={() => setView("home")} />
          </motion.div>
        ) : (
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Home onOpenProject={() => setView("project")} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
