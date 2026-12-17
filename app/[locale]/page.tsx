import AboutMe from '@/components/sections/AboutMe'
import Contact from '@/components/sections/Contact'
import EducationSection from '@/components/sections/EducationSection'
import HeroBanner from '@/components/sections/HeroBanner'
import Projects from '@/components/sections/Projects'
import StackSection from '@/components/sections/StackSection'

export default function HomePage() {
  return (
    <main>
      <HeroBanner />
      <AboutMe />
      <StackSection />
      <Projects />
      <EducationSection />
      <Contact />
    </main>
  )
}
