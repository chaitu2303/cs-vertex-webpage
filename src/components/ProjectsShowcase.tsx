"use client"

import { useState } from "react"
import { ProjectCard } from "./ProjectCard"
import t from "./projects.module.css"

type Project = {
  id: string
  title: string
  category: string | null
  shortSummary: string | null
  challenge: string
  solution: string
  technologies: string
  impact: string
  objectives: string | null
  features: string | null
  outcomes: string | null
  useCase: string | null
  image: string | null
  galleryImages: string | null
  github: string | null
  liveDemo: string | null
  documentation: string | null
  isFeatured: boolean
  published: boolean
  status?: string
  order: number
  createdAt: Date
  updatedAt: Date
}

export function ProjectsShowcase({ projects }: { projects: Project[] }) {
  const [activeFilter, setActiveFilter] = useState<string>('All')

  // Grouped and Base Filters
  const baseFilters = ['All', 'Web', 'Mobile', 'AI', 'IoT / Embedded / Robotics']
  const dynamicFilters = new Set<string>()

  projects.forEach(p => {
    if (p.published && p.status !== 'Archived' && p.status !== 'Draft' && p.category) {
      p.category.split(',').forEach((c: string) => {
        const cat = c.trim()
        if (!cat) return
        
        const lowerCat = cat.toLowerCase()
        if (['web', 'mobile', 'ai'].includes(lowerCat)) return
        if (['iot', 'embedded', 'robotics'].includes(lowerCat)) return
        
        dynamicFilters.add(cat)
      })
    }
  })

  const filters = [...baseFilters, ...Array.from(dynamicFilters).sort()]
  
  const activeProjects = projects.filter(p => {
    if (!p.published || p.status === 'Archived' || p.status === 'Draft') return false
    
    if (activeFilter === 'All') return true
    if (!p.category) return false
    
    const catsString = p.category.toLowerCase()
    
    if (activeFilter === 'IoT / Embedded / Robotics') {
      return catsString.includes('iot') || catsString.includes('embedded') || catsString.includes('robotics')
    }
    
    const catsArray = p.category.split(',').map((c: string) => c.trim().toLowerCase())
    return catsArray.includes(activeFilter.toLowerCase())
  })

  // Featured projects lead; the rest keep their saved order (sort is stable).
  const orderedProjects = [...activeProjects].sort((a, b) => Number(!!b.isFeatured) - Number(!!a.isFeatured))

  return (
    <div className={t.wrap}>
      <div className={t.filters} role="group" aria-label="Filter projects by category">
        {filters.map(filter => (
          <button key={filter} type="button" className={t.filter} aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)}>
            {filter}
          </button>
        ))}
      </div>
      {activeProjects.length > 0 ? (
        <div className={t.grid}>
          {orderedProjects.map((project, i) => (
            <div key={project.id} className={i === 0 && project.isFeatured ? t.lead : undefined}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      ) : <p className={t.empty}>No projects found in this category.</p>}
    </div>
  )
}
