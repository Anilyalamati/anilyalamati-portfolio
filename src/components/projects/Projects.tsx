import { projects } from '../../data/projects';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { ProjectCarousel } from './ProjectCarousel';

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden border-y border-ivory/8 bg-indigo-950/40 py-28 sm:py-36"
    >
      <Container>
        <SectionHeading
          title="A few things I've built."
          description="Academic and personal projects — status and links reflect exactly what's available today."
        />
        <ProjectCarousel projects={projects} />
      </Container>
    </section>
  );
}
