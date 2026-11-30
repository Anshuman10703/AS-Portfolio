'use client'

import Project from "@/components/Project"

const projects = [
  {
    title: "ARCHIVA",
    imageUrl: '/archiva-project-dark.png',
    video: "/archiva-project.mp4",
    link: "https://archiva-topaz.vercel.app",
    repo: "https://github.com/Anshuman10703",
    tags: ['Next.js','React','Gemini AI','Architectural visualization']
  },
  {
    title: "VYBE",
    imageUrl: '/vybe-project-dark.png',
    video: "/vybe-project.mp4",
    link: "https://vybe-theta-sooty.vercel.app/",
    repo: "https://github.com/Anshuman10703",
    tags: ['AI agents','Inngest','e2b','Prisma','Gemini']
  }
]

export default function Works() {
  return (
    <main className="h-auto lg:h-[400svh] min-h-full w-full bg-(--bg-color) py-10 lg:py-4 px-6 lg:px-12 flex flex-col lg:flex-row items-center justify-between">

      {/* LEFT COLUMN */}
      <section className="w-full lg:w-1/2 min-h-full lg:h-screen flex flex-col items-center justify-start py-0 lg:py-[20vh]">
        
        {/* Project: VYBE */}
        <Project
          src={projects[1].imageUrl}
          title={projects[1].title}
          video={projects[1].video}
          link={projects[1].link}
          tags={projects[1].tags}
          className="mt-12 lg:mt-[100vh]"
        />

      </section>

      {/* RIGHT COLUMN */}
      <section className="w-full lg:w-1/2 min-h-full lg:h-screen flex flex-col items-center justify-start py-0 lg:py-[20vh]">
        
        {/* Project: ARCHIVA */}
        <Project
          src={projects[0].imageUrl}
          title={projects[0].title}
          video={projects[0].video}
          link={projects[0].link}
          tags={projects[0].tags}
          className="mt-12 lg:mt-0"
        />


      </section>

    </main>
  )
}