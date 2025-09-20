import { useState } from "react";
import {cn} from '@/lib/utils'

const skills = [
  { name: 'HTML/CSS', level: 85, category: 'frontend' },
  { name: 'JavaSCript', level: 80, category: 'frontend' },
  { name: 'React', level: 70, category: 'frontend' },
  { name: 'Tailwind CSS', level: 70, category: 'frontend' },
  { name: 'Python', level: 85, category: 'backend' },
  { name: 'VS Code', level: 90, category: 'tools' }
];

const categories = ['all', 'frontend', 'backend', 'tools'] //this is to loop so you need a list array

export const SkillsSection = () => {

//category selector
    const [activeCategory, setActiveCategory] = useState('all') //all shows all the different categories
//

//loop through this skills array, going through each item and choose which item we want to keep on the filteredSkills. 
//if the condition is true then we keep the item if not then we do not.
//on the website when u choose frontend, backend etc it will only shows those skills
    const filteredSkills = skills.filter((skill) => activeCategory === 'all' || skill.category === activeCategory)

  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary">Skills</span>
        </h2>

        {/* this is to loop for the catefories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category, key) => (
                <button //to select the categories individually 
                 key={key} 
                 onClick={() => setActiveCategory(category)}
                 className={cn(
                    "px-5 py-2 rounded-full transition-colors duration-300 capitalize",
                    activeCategory === category ? 'bg-primary text-primary-foreground' : 'bg-secondary/70 text-foreground hover:bg-secondary'
                    )}>
                    {category}
                </button>
            ))}
        </div>

        {/* Skill Cards Grid also to loop through the skills and shows on the boxes. boxes apper because of the loop*/}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, key) => (
            <div
              key={key}
              className="bg-card p-6 rounded-lg shadow-xs card-hover"
            >
              <div className="text-left mb-4">
                <h3 className="font-semibold text-lg">{skill.name}</h3>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden mb-2">
                <div
                  className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>

              {/* Percentage */}
              <div className="text-right mt-1">
                <span className="text-sm text-muted-foreground">
                  {skill.level}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
