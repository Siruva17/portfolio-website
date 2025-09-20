import {Code, User, Briefcase} from 'lucide-react'

export const AboutSection = () => {

    return(
        <section id="about" className="py-24 px-24 relative">

            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                    About <span className="text-primary">Me</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h3 className="text-2xl font-semibold">Passionate Web Developer </h3>

                        <p className="text-muted-foreground">
                            I'm a Computer Science student specializing in web development, with a strong interest in front-end technologies. 
                            I enjoy building responsive, user-friendly websites and continuously improving my skills in HTML, CSS, JavaScript, React, and Tailwind CSS. 
                            While I'm still growing my experience, I'm passionate about creating clean, accessible interfaces and always eager to learn.
                        </p>

                        <p className="text-muted-foreground">
                           I'm passionate about building visually appealing, user-friendly websites that offer a seamless user experience. 
                           As a web development enthusiast, I'm always learning new tools and techniques to stay up to date with the 
                           latest trends and best practices in the industry.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">

                            <a href="#contact" className="cosmic-button"> 
                                Get In Touch
                            </a>

                            <a 
                                href="/CV.pdf"
                                download
                                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"> 
                                Download CV
                            </a>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Code className='h-6 w-6 text-primary'/>
                                </div>
                                <div className='text-left'>
                                    <h4 className='font-semibold text-lg'>Web Development</h4>
                                    <p className='text-muted-foreground'>Creating responsive websites and web applications with modern frameworks.</p>
                                </div>
                            </div>
                        </div>
                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <User className='h-6 w-6 text-primary'/>
                                </div>
                                <div className='text-left'>
                                    <h4 className='font-semibold text-lg'>UI/UX Design</h4>
                                    <p className='text-muted-foreground'>Designing intuitive user interfacces and seamless user experiences</p>
                                </div>
                            </div>
                        </div>
                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Briefcase className='h-6 w-6 text-primary'/>
                                </div>
                                <div className='text-left'>
                                    <h4 className='font-semibold text-lg'>Leading Projects</h4>
                                    <p className='text-muted-foreground'>
                                        I've collaborated on web development projects where I contributed to the front-end design and helped 
                                        guide the implementation process, taking initiative in organizing tasks and ensuring deadlines were met.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
        </section>
    )
}
