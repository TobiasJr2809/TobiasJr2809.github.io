import { Background } from './components/Background.tsx'
import { Contact } from './components/Contact.tsx'
import { Header } from './components/Header.tsx'
import { Hero } from './components/Hero.tsx'
import { Method } from './components/Method.tsx'
import { Projects } from './components/Projects.tsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <Method />
        <Background />
      </main>
      <Contact />
    </>
  )
}
