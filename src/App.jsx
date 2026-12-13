const projects = [
  {
    title: "C# Desktop Calculator",
    description:
      "A Windows Forms application supporting basic arithmetic operations, continuous calculations, and input validation.",
    tags: ["C#", ".NET", "Windows Forms"],
    github: "https://github.com",
    live: "#",
  },
  {
    title: "Developer Portfolio",
    description:
      "A responsive personal website built to showcase software projects, technical skills, and contact details.",
    tags: ["React", "Tailwind CSS", "Vite"],
    github: "https://github.com",
    live: "https://my-portfolio-livid-delta-59.vercel.app",
  },
  {
    title: "Godot 2D Game Project",
    description:
      "A 2D game developed using the Godot engine, featuring player movement, enemy AI, and basic game mechanics.",
    tags: ["Godot", "GDScript", "Game Development"],
    github: "https://github.com",
    live: "#",
  },
];

const skills = [
  "JavaScript (ES6+)",
  "React",
  "Tailwind CSS",
  "Python",
  "Flutter",
  "C#",
  ".NET",
  "HTML & CSS",
  "Git & GitHub",
  "VS Code",
];

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-sky-500 selection:text-white">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#" className="text-lg font-bold tracking-tight text-sky-400">
            Alexander<span className="text-slate-100">.dev</span>
          </a>
          <nav className="flex gap-6 text-sm font-medium text-slate-300">
            <a href="#projects" className="hover:text-sky-400 transition">
              Projects
            </a>
            <a href="#skills" className="hover:text-sky-400 transition">
              Skills
            </a>
            <a href="#contact" className="hover:text-sky-400 transition">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        {/* Hero Section */}
        <section className="py-24 sm:py-32">
          <p className="text-sm font-semibold uppercase tracking-widest text-sky-400">
            Hi, my name is
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-sky-400 sm:text-6xl">
            SANCHEZ, <span className="text-white">Marquis Alexander V.</span>
          </h1>
          <h2 className="mt-2 text-2xl font-bold text-slate-400 sm:text-4xl">
            I build software, web/mobile applications.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400">
            I am an aspiring software developer focused on creating clean,
            functional desktop and web applications. Currently building projects
            with React, Tailwind CSS, and C#.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition"
            >
              View My Work
            </a>
            <a
              href="https://github.com/alexwhoo123-lab"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-slate-500 hover:bg-slate-900 transition"
            >
              GitHub Profile
            </a>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="border-t border-slate-800/80 py-20">
          <h3 className="text-2xl font-bold text-white">Featured Projects</h3>
          <p className="mt-2 text-sm text-slate-400">
            A few things I have built recently.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <div
                key={project.title}
                className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/60 p-6 hover:border-sky-500/50 transition"
              >
                <div>
                  <h4 className="text-lg font-semibold text-white">
                    {project.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-slate-800 px-2.5 py-1 text-xs font-medium text-sky-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex gap-4 text-sm font-medium text-slate-300">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-sky-400 transition"
                    >
                      Code &rarr;
                    </a>
                    {project.live !== "#" && (
                      <a
                        href={project.live}
                        target="_blank" 
                        rel="noreferrer"
                        className="hover:text-sky-400 transition"
                      >
                        Live Demo &rarr;
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="border-t border-slate-800/80 py-20">
          <h3 className="text-2xl font-bold text-white">Skills & Tools</h3>
          <div className="mt-6 flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-slate-800 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="border-t border-slate-800/80 py-20">
          <h3 className="text-2xl font-bold text-white">Get In Touch</h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
            Feel free to reach out if you want to collaborate on a project or
            just connect.
          </p>
          <a
            href="mailto:youremail@example.com"
            className="mt-6 inline-block rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition"
          >
            Say Hello
          </a>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-8 text-center text-xs text-slate-500">
        Built with React & Tailwind CSS &bull; {new Date().getFullYear()} Sanchez_A
      </footer>
    </div>
  );
}
