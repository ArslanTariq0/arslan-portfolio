import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing maintainable, scalable code that stands the test of time.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Optimizing for speed and delivering lightning-fast user experiences.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working closely with teams to bring ideas to life.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Staying ahead with the latest technologies and best practices.",
  },
];

export const About = () =>{
return ( <section id="about" className="py-32 relative overflow-hidden">
   <div  className="container mx-auto px-6 relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
         {/* Left Colum */}
         <div className="space-y-8">
            <div className="animate-fade-in">
            <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">About Me</span>
         </div>

         <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
            Building the future,
            <span className="font-serif italic font-normal text-white">
              {" "} one component at a time.</span>
         </h2>
         <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
          <p>
                I'm a software engineer with hands-on experience building backend systems and 
                full-stack applications that solve real business problems. My journey started 
                with a curiosity for how things work under the hood, and it's evolved into 
                strong expertise in Python-based backend development.
              </p>
              <p>
                I specialize in Django, Django REST Framework, and FastAPI, building everything
                from multi-tenant enterprise systems to automated data pipelines — with Vue.js on
                the frontend when needed. My approach combines clean API design with practical 
                problem-solving, whether that's handling race conditions in a financial system or
                building scraping pipelines that harvest and classify data at scale.
              </p>
              <p>
                When I'm not coding, you'll find me exploring new tools and frameworks, sharpening
                my skills for the next challenge, and diving deep into how the systems I build 
                actually scale in production.
              </p>
         </div>
         <div className=" glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
          <p className="text-lg font-medium italic text-foreground">
            "I care about building systems that just work — reliable APIs, clean
              data models, and backend architecture that doesn't fall over
              when things get complicated. Good code should be easy for the
              next person to pick up and extend."
          </p>

         </div>
      </div>

      {/* Right column highlights */}
      <div className="grid sm:grid-cols-2 gap-6">
        {highlights.map((item,idx)=>(
          <div
           key={idx}
            className="glass p-6 rounded-2xl animate-fade-in"
          style={{animationDelay: `${(idx + 1 )* 100}ms`}}
          >
            
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
              <item.icon  className="w-6 h-6 text-primary " />
              </div>
            <h3 className="text-lg font-semibold mb-2 ">{item.title}</h3>
            <p className="text-sm text-muted-foreground">
              {item.description}
              </p>
            </div>
        ))}

        </div>
      </div>
   </div>
   </section>
 );
};