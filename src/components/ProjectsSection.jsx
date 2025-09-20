import digitalClock from '../assets/digital-clock.jpg';
import weatherApp from '../assets/weather-app.jpeg';
import outcastRestaurant from '../assets/outcast-restaurant.jpeg';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Digital Clock',
    description: 'This digital project is built using React. It displays the current time in a 12-hour format with AM/PM.',
    image: digitalClock,
    tags: ['React', 'CSS', 'HTML', 'JavaScript'],
    demoUrl: 'https://siruva17.github.io/digital-clock/',
    githubUrl: 'https://github.com/Siruva17/digital-clock',
  },
  {
    id: 2,
    title: 'Outcast Restaurant',
    description: 'This project is built using HTML and CSS. A simple and clean restaurant order menu.',
    image: outcastRestaurant,
    tags: ['HTML', 'CSS'],
    demoUrl: 'https://68ce4453e58c85881f9aa2cf--boisterous-stardust-c3ce83.netlify.app/',
    githubUrl: 'https://github.com/Siruva17/restaurant',
  },
  {
    id: 3,
    title: 'Weather App',
    description: 'Built using HTML, CSS, and JavaScript. Get the weather of any city using the OpenWeather API.',
    image: weatherApp,
    tags: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'https://luminous-truffle-0040e4.netlify.app/',
    githubUrl: 'https://github.com/Siruva17/weather-app',
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-6 md:px-24 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-2xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent beginner projects. Each one helped me learn and apply real coding experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group bg-card rounded-lg overflow-hidden shadow-md transition-transform hover:scale-[1.02]">
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 border text-xs font-medium rounded-full bg-primary/10 text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{project.description}</p>

                <div className="flex space-x-3">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground/80 hover:text-primary transition-colors duration-300"
                  >
                    <ExternalLink size={20} />
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground/80 hover:text-primary transition-colors duration-300"
                  >
                    <Github size={20} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className='text-center mt-12'>
            <a 
                className='cosmic-button w-fit flex items-center mx-auto gap-2' 
                target='_blank'
                href='https://github.com/Siruva17'
            >
                Check My Github <ArrowRight size={16} />
            </a>

        </div>
      </div>
    </section>
  );
};
