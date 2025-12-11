// main homepage content

export default function Home() {
  return (

    <main className="min-h-screen bg-white-950 text-zinc-100">
      
      {/* ============ HERO SECTION ============ */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
        
        {/* Decorative gradient blur in background */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-500/25 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-emerald-500/25 rounded-full blur-3xl" />
        
        {/* Content container - max-w-3xl keeps text readable width */}
        <div className="relative z-10 text-center max-w-3xl">
          
          {/* Profile image - replace "/headshot.png" with your actual image */}
          {/* You'll put your image in the "public" folder */}
          <div className="mb-8">
            <div className="w-40 h-40 mx-auto rounded-full bg-gradient-to-br from-emerald-400 to-sky-500 p-1">
              <div className="w-full h-full rounded-full bg-zinc-950 flex items-center justify-center text-4xl">
                <img
                  src="/headshot.png"
                  alt="Andria Chen headshot"
                  className="w-full h-full rounded-full object-cover"/>
              </div>
            </div>
          </div>
          
          {/* Name */}
          <h1 className="text-5xl md:text-7xl bg-gradient-to-r from-emerald-400 to-sky-500 bg-clip-text text-transparent font-bold mb-4 tracking-tight">
            Andria Chen
          </h1>
          
          {/* Tagline */}
          <p className="text-xl md:text-2xl text-zinc-900 font-semibold mb-6">
            Cognitive &amp; Brain Science + Computer Science
          </p>
          
          {/* Short bio */}
          <p className="text-lg text-zinc-500 mb-10 max-w-xl mx-auto">
              Tufts University junior passionate about leveraging AI/ML to drive data-powered healthcare innovation.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex gap-4 justify-center flex-wrap">
            <a 
              href="#projects" 
              className="px-6 py-3 bg-blue-400 hover:bg-blue-300 text-zinc-950 font-semibold rounded-lg transition-colors"
            >
              View Projects
            </a>
            <a 
              href="/resume.pdf" 
              className="px-6 py-3 bg-emerald-400 border border-emerald-500 hover:bg-emerald-300 text-zinc-950 font-semibold rounded-lg transition-colors"
            >
              Resume
            </a>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-10 animate-bounce">
          <svg className="w-6 h-6 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* ============ SKILLS SECTION ============ */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          
          <h2 className="text-3xl text-zinc-900 font-bold mb-12 text-center">Technical Skills</h2>
          
          {/* Skills grid - flex-wrap lets items flow to new lines */}
          <div className="flex flex-wrap justify-center gap-3">
            {/* Each skill is a "badge" - you can add/remove these */}
            {[
              "Python",
              "C++",
              "C#",
              "PyTorch",
              "scikit-learn",
              "pandas",
              "PyMC",
              "Machine Learning",
              "Time Series Analysis",
              "Bayesian Statistics",
              "Machine Learning",
              "Ensemble Methods",
              "Multi-label Classification",
              "Data Visualization",
              "Git",
            ].map((skill) => (
              // When you render a list in React, each item needs a unique "key"
              <span 
                key={skill}
                className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-full text-sm text-zinc-300 hover:border-emerald-500/50 hover:text-emerald-400 transition-colors cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PROJECTS SECTION ============ */}
      <section id="projects" className="py-24 px-6 bg-white-950/50">
        <div className="max-w-5xl mx-auto">
          
          <h2 className="text-5xl md:text-7xl text-center bg-gradient-to-r from-emerald-400 to-sky-500 bg-clip-text text-transparent font-bold mb-4 tracking-tight">Featured Projects</h2>
          
          {/* Projects grid */}
          <div className="grid md:grid-cols-2 gap-6">
            
            {/* Project Card 1 */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition-colors">
              <div className="text-4xl mb-4">🧬</div>
              <h3 className="text-xl font-semibold mb-2">SymSense AI</h3>
              <p className="text-zinc-400 mb-4">
                Feature Engineering Lead developing ML models for autoimmune disease detection. 
                Improved AUC from 0.644 to 0.791 through systematic validation across multiple architectures.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs px-2 py-1 bg-zinc-800 rounded text-zinc-400">Python</span>
                <span className="text-xs px-2 py-1 bg-zinc-800 rounded text-zinc-400">Ensemble Methods</span>
                <span className="text-xs px-2 py-1 bg-zinc-800 rounded text-zinc-400">Time Series</span>
              </div>
            </div>

            {/* Project Card 2 */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition-colors">
              <div className="text-4xl mb-4">🔬</div>
              <h3 className="text-xl font-semibold mb-2">NYU Grossman Research</h3>
              <p className="text-zinc-400 mb-4">
                Investigated protein signaling pathways and glucose/lipid metabolism 
                at NYU Grossman School of Medicine.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs px-2 py-1 bg-zinc-800 rounded text-zinc-400">Research</span>
                <span className="text-xs px-2 py-1 bg-zinc-800 rounded text-zinc-400">Life Sciences</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ============ EXPERIENCE SECTION ============ */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          
          <h2 className="text-3xl font-bold text-zinc-900 mb-12 text-center">Experience</h2>
          
          {/* Timeline-style experience list */}
          <div className="space-y-8">
            
            <div className="border-l-2 border-emerald-500 pl-6">
              <p className="text-emerald-400 text-sm text-zinc-900 font-medium">Current</p>
              <h3 className="text-xl text-zinc-900 font-semibold">Feature Engineering Lead</h3>
              <p className="text-zinc-900">SymSense AI</p>
              <p className="text-zinc-900 mt-2 text-sm">
                Leading feature engineering for autoimmune disease detection using ensemble methods, 
                multi-label classification, and time series modeling on healthcare datasets.
              </p>
            </div>

            <div className="border-l-2 border-zinc-900 pl-6">
              <p className="text-zinc-900 text-sm font-medium">2024</p>
              <h3 className="text-xl text-zinc-900 font-semibold">AI/ML Fellow</h3>
              <p className="text-zinc-900">MIT</p>
              <p className="text-zinc-900 mt-2 text-sm">
                Fellowship focused on artificial intelligence and machine learning applications.
              </p>
            </div>

            <div className="border-l-2 border-zinc-900 pl-6">
              <p className="text-zinc-900 text-sm font-medium">Research</p>
              <h3 className="text-xl text-zinc-900 font-semibold">Clinical Research</h3>
              <p className="text-zinc-900">NYU Grossman • SUNY Downstate</p>
              <p className="text-zinc-900 mt-2 text-sm">
                Research experience spanning oncology, neurology, and metabolic pathways.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ============ INVOLVEMENT SECTION ============ */}
      <section className="py-24 px-6 bg-zinc-900/50">
        <div className="max-w-5xl mx-auto">
          
          <h2 className="text-3xl font-bold mb-12 text-center">Leadership &amp; Involvement</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🎓</div>
              <h3 className="font-semibold mb-2">Chinese Student Association</h3>
              <p className="text-zinc-900 text-sm">Mentor at Tufts University</p>
            </div>

            <div className="text-center p-6">
              <div className="text-4xl mb-4">🧩</div>
              <h3 className="font-semibold mb-2">Rebels Connect</h3>
              <p className="text-zinc-900 text-sm">Former President • Autism Advocacy</p>
            </div>

            <div className="text-center p-6">
              <div className="text-4xl mb-4">🔬</div>
              <h3 className="font-semibold mb-2">Brain Exercise Initiative</h3>
              <p className="text-zinc-900 text-sm">STEM Program Volunteer</p>
            </div>

          </div>
        </div>
      </section>

      {/* ============ CONTACT SECTION ============ */}
      <section className="py-24 px-6">
        <div className="max-w-xl mx-auto text-center">
          
          <h2 className="text-3xl text-center bg-gradient-to-r from-emerald-400 to-sky-500 bg-clip-text text-transparent font-bold mb-4 tracking-tight">Let's Connect!</h2>
          <p className="text-zinc-900 mb-10">
            I'm always interested in research opportunities, collaborations, and conversations 
            about healthcare AI/ML and cognitive science.
          </p>
          
          {/* Social links */}
          <div className="flex justify-center gap-6">
            <a 
              href="https://www.linkedin.com/in/andriachen/" 
              target="_blank"
              className="text-zinc-900 hover:text-emerald-400 transition-colors"
            >
              LinkedIn
            </a>
            <a 
              href="https://github.com/andriachen" 
              target="_blank"
              className="text-zinc-900 hover:text-emerald-400 transition-colors"
            >
              GitHub
            </a>
            <a 
              href="mailto:andriachen81@gmail.com"
              className="text-zinc-900 hover:text-emerald-400 transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="py-8 px-6 border-t border-zinc-800">
        <p className="text-center text-zinc-900 text-sm">
          © 2025 Andria Chen. Built with Next.js
        </p>
      </footer>

    </main>
  );
}