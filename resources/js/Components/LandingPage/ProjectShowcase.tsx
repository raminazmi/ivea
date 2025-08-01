const ProjectShowcase = () => {
    const projects = [
        {
            id: 1,
            title: "اختر أسلــوب العمــل للمكــاتب",
            subtitle: "ابحث عن اسلوبك",
            buttonText: "إبدأ الإختيار",
            image: "/images/building2.png"
        },
        {
            id: 2,
            title: "اختر أسلــوب العمــل للمنــازل",
            subtitle: "ابحث عن اسلوبك",
            buttonText: "إبدأ الإختيار",
            image: "/images/building1.png"
        },
        {
            id: 3,
            title: "اختر أسلــوب العمــل للمحــلات",
            subtitle: "ابحث عن اسلوبك",
            buttonText: "إبدأ الإختيار",
            image: "/images/building3.png"
        },
        {
            id: 4,
            title: "اختر أسلــوب العمــل للفنــادق",
            subtitle: "ابحث عن اسلوبك",
            buttonText: "إبدأ الإختيار",
            image: "/images/building4.png"
        }
    ];

    return (
        <div className="py-4 md:pt-4 md:pb-16  px-4">
            <div className="max-w-7xl mx-auto">
                {/* Mobile View (1 column) */}
                <div className="grid grid-cols-1 gap-16 md:hidden">
                    {projects.map((project) => (
                        <div key={project.id} className="group relative overflow-visible rounded-3xl overflow-hidden bg-primary-gray shadow-lg flex flex-col">
                            <div className='flex flex-col justify-center gap-2 py-4 px-4'>
                                <h3 className="text-sm font-bold mb-2">{project.title}</h3>
                                <p className="mb-4 text-xs">{project.subtitle}</p>
                                <button className="bg-white text-[#0D1F40] px-3 py-1 rounded-full font-bold text-sm transition-all duration-300 w-fit hover:bg-gray-100">
                                    {project.buttonText}
                                </button>
                            </div>
                            <div className={`relative overflow-visible flex justify-center 
                                ${project.image === "/images/building4.png" ? '-mt-8' : '-mt-6 -mb-1'}`}>
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className={`${project.image === "/images/building4.png" ? 'w-32' : 'w-48'} h-32 object-contain transition-transform duration-500 group-hover:scale-105`}
                                    style={{ zIndex: 10 }}
                                />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Desktop View (4 columns - Original Design) */}
                <div className="hidden md:grid grid-cols-4 gap-6">
                    {projects.map((project) => (
                        <div key={project.id} className="group relative overflow-visible rounded-3xl overflow-hidden bg-primary-gray shadow-lg flex">
                            <div className='flex flex-col justify-center gap-2 py-2 p-4'>
                                <h3 className="text-sm font-bold mb-2">{project.title}</h3>
                                <p className="mb-4 text-xs">{project.subtitle}</p>
                                <button className="bg-white text-[#0D1F40] px-2 py-1 rounded-full font-bold text-sm transition-all duration-300 w-fit">
                                    {project.buttonText}
                                </button>
                            </div>
                            <div className={`${project.image == "/images/building4.png" ? '-mt-14' : '-mt-10 -mb-2'} relative overflow-visible`}>
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className={`${project.image == "/images/building4.png" ? 'w-40' : 'w-80'} h-[180px] object-contain transition-transform duration-500 group-hover:scale-105`}
                                    style={{ zIndex: 10 }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProjectShowcase;