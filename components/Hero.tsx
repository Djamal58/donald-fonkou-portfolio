'use client';

import { useEffect, useRef, useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { BlurIn } from './BlurIn';
import { SplitText } from './SplitText';
import { useLanguage } from '@/lib/LanguageContext';

const MUX_VIDEO_SRC =
  'https://stream.mux.com/s8pMcOvMQXc4GD6AX4e1o01xFogFxipmuKltNfSYza0200.m3u8';
const MUX_POSTER =
  'https://image.mux.com/s8pMcOvMQXc4GD6AX4e1o01xFogFxipmuKltNfSYza0200/thumbnail.png?time=0';

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { t, isRTL } = useLanguage();
  const hero = t.hero;
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hlsInstance: any = null;

    const initVideo = async () => {
      try {
        // Native HLS support (Safari)
        if (video.canPlayType('application/vnd.apple.mpegurl')) {
          video.src = MUX_VIDEO_SRC;
          video.play().catch(() => {});
          setVideoReady(true);
          return;
        }

        // Dynamic import to avoid SSR issues
        const HlsModule = await import('hls.js');
        const Hls = HlsModule.default || HlsModule;

        if (Hls.isSupported && Hls.isSupported()) {
          hlsInstance = new Hls();
          hlsInstance.loadSource(MUX_VIDEO_SRC);
          hlsInstance.attachMedia(video);
          hlsInstance.on(Hls.Events.MANIFEST_PARSED, () => {
            video.play().catch(() => {
              // Autoplay prevented
            });
            setVideoReady(true);
          });
          hlsInstance.on(Hls.Events.ERROR, (_event: any, data: any) => {
            console.warn('HLS error:', data);
            // Fallback to poster if video fails
            if (data.fatal) {
              setVideoReady(false);
            }
          });
        } else {
          // Fallback: try direct src anyway
          video.src = MUX_VIDEO_SRC;
          setVideoReady(true);
        }
      } catch (err) {
        console.warn('Video init error:', err);
        setVideoReady(false);
      }
    };

    initVideo();

    return () => {
      if (hlsInstance) {
        hlsInstance.destroy();
      }
    };
  }, []);

  return (
    <section
      className="relative h-screen w-full overflow-hidden"
      style={{ backgroundColor: '#070612' }}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        poster={MUX_POSTER}
        className="absolute inset-0 h-full w-full object-cover origin-left transition-opacity duration-700"
        style={{
          marginLeft: isRTL ? '-200px' : '200px',
          transform: 'scale(1.2)',
          zIndex: 0,
          opacity: videoReady ? 1 : 0.6,
        }}
      />

      {/* Bottom Fade Gradient */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40"
        style={{
          background: 'linear-gradient(to top, #070612, transparent)',
          zIndex: 10,
        }}
      />

      {/* Content */}
      <div
        className="relative flex h-full items-center px-6 lg:px-12"
        style={{ zIndex: 20 }}
      >
        <div className="mx-auto w-full max-w-7xl">
          <div className="flex flex-col gap-12">
            {/* Badge / Heading / Subtitle Group */}
            <div className="flex flex-col gap-6">
              {/* Badge */}
              <BlurIn delay={0} duration={0.6}>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 backdrop-blur-sm w-fit">
                  <Sparkles className="h-3 w-3 text-white/80" />
                  <span className="text-sm font-medium text-white/80">
                    {hero.badge}
                  </span>
                </div>
              </BlurIn>

              {/* Main Heading */}
              <h1
                className={`text-4xl font-medium leading-tight text-white md:text-5xl lg:text-6xl lg:leading-[1.2] ${
                  isRTL ? 'font-arabic' : ''
                }`}
              >
                <span className="block">
                  <SplitText
                    text={hero.line1}
                    duration={0.6}
                    wordDelay={0.08}
                    initialDelay={0}
                  />
                </span>
                <span className="inline">
                  <SplitText
                    text={hero.line2}
                    duration={0.6}
                    wordDelay={0.08}
                    initialDelay={0.32}
                  />
                </span>{' '}
                <span className="inline font-serif italic text-blue-200">
                  <SplitText
                    text={hero.line3}
                    duration={0.6}
                    wordDelay={0.08}
                    initialDelay={0.48}
                  />
                </span>
              </h1>

              {/* Subtitle */}
              <BlurIn delay={0.4} duration={0.6}>
                <p className="max-w-xl text-lg font-normal leading-relaxed text-white/80">
                  {hero.subtitle}
                </p>
              </BlurIn>
            </div>

            {/* CTA Buttons */}
            <BlurIn delay={0.6} duration={0.6}>
              <div className="flex flex-wrap gap-4">
                <a
                  href={`mailto:loic.ndonald@outlook.fr?subject=${encodeURIComponent(
                    'Project Inquiry — Donald Fonkou Portfolio'
                  )}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-base font-medium text-[#070612] transition-colors hover:bg-gray-100"
                >
                  {hero.ctaPrimary}
                  <ArrowRight className={`h-4 w-4 ${isRTL ? 'rotate-180' : ''}`} />
                </a>
                <a
                  href="#experience"
                  className="rounded-full bg-white/20 px-8 py-3 text-base font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/30"
                >
                  {hero.ctaSecondary}
                </a>
              </div>
            </BlurIn>
          </div>
        </div>
      </div>
    </section>
  );
}
