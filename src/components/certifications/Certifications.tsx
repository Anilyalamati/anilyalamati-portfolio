import { useCallback, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Building2, Eye } from 'lucide-react';
import { certifications } from '../../data/certifications';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import type { Certification } from '../../types';
import DepthCarousel from '../DepthCarousel/DepthCarousel';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { CertificationModal } from './CertificationModal';

export function Certifications() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalCert, setModalCert] = useState<Certification | null>(null);
  const viewButtonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = usePrefersReducedMotion();

  const carouselItems = useMemo(
    () =>
      certifications.map((cert) => ({
        image: cert.image,
        alt: cert.imageAlt,
      })),
    [],
  );

  const handleSlideChange = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  const handleOpenModal = useCallback(() => {
    const current = certifications[activeIndex];
    if (current) {
      setModalCert(current);
    }
  }, [activeIndex]);

  const handleCloseModal = useCallback(() => {
    setModalCert(null);
  }, []);

  const activeCert = certifications[activeIndex] ?? certifications[0];

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative overflow-hidden border-y border-ivory/8 bg-indigo-950/40 py-28 sm:py-36"
    >
      {/* Subtle ambient glow behind DepthCarousel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[32rem] w-[56rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/20 blur-3xl"
      />

      <Container className="relative">
        <SectionHeading
          title="Certifications & achievements."
          description="Hackathon wins, summer internship experience, and certified technical coursework."
        />

        <div className="reveal-up">
          {/* React Bits DepthCarousel stage */}
          <div className="relative mx-auto h-[340px] w-full max-w-4xl sm:h-[460px] md:h-[540px]">
            <DepthCarousel
              items={carouselItems}
              cardWidth={380}
              cardHeight={480}
              radius={18}
              tint="#282B4A"
              depth={180}
              spread={76}
              tilt={18}
              tiltDirection="right"
              perspective={1400}
              visibleCards={2}
              falloff={0.16}
              blur={2}
              duration={750}
              ease="power3.out"
              autoplay={false}
              loop={true}
              showControls={true}
              showIndicators={true}
              onChange={handleSlideChange}
            />
          </div>

          {/* Active Certificate Details Panel */}
          {activeCert && (
            <div className="mx-auto mt-8 max-w-3xl">
              <div className="rounded-2xl border border-[#E8D2B5]/20 bg-gradient-to-b from-ivory/[0.06] to-ivory/[0.015] p-6 backdrop-blur-xl shadow-[0_20px_56px_-20px_rgba(10,12,28,0.75),inset_0_1px_0_0_rgba(238,235,218,0.12)] sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCert.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={{ duration: reduceMotion ? 0 : 0.25, ease: 'easeOut' }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8D2B5]/35 bg-[#E8D2B5]/10 px-3 py-1 font-mono text-[10px] font-medium tracking-[0.16em] text-[#E8D2B5] uppercase">
                        <Award size={11} aria-hidden="true" />
                        {activeCert.category}
                      </span>

                      <span className="font-mono text-xs tracking-[0.18em] text-ivory-faint">
                        {String(activeIndex + 1).padStart(2, '0')} /{' '}
                        {String(certifications.length).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                      <div className="min-w-0">
                        <h3 className="font-display text-2xl leading-snug text-ivory sm:text-3xl">
                          {activeCert.title}
                        </h3>
                        <p className="mt-2 flex items-start gap-2 text-sm text-ivory-dim sm:text-base">
                          <Building2
                            size={16}
                            className="mt-0.5 shrink-0 text-[#E8D2B5]/75"
                            aria-hidden="true"
                          />
                          <span>{activeCert.issuer}</span>
                        </p>

                        <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-ivory/10 pt-4">
                          {activeCert.details.map((detail) => (
                            <div
                              key={detail.label}
                              className="flex items-baseline gap-2 text-xs sm:text-sm"
                            >
                              <dt className="font-mono text-[10px] tracking-[0.14em] text-ivory-faint uppercase">
                                {detail.label}:
                              </dt>
                              <dd className="text-ivory/95">{detail.value}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>

                      <div className="shrink-0">
                        <button
                          ref={viewButtonRef}
                          type="button"
                          onClick={handleOpenModal}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ivory px-6 py-3 text-xs font-medium tracking-[0.12em] text-indigo-950 uppercase transition-colors duration-300 hover:bg-[#E8D2B5] sm:w-auto"
                        >
                          <Eye size={15} aria-hidden="true" />
                          VIEW CERTIFICATE
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          )}
        </div>
      </Container>

      <CertificationModal
        certification={modalCert}
        onClose={handleCloseModal}
        returnFocusRef={viewButtonRef}
      />
    </section>
  );
}
