/**
 * The 47-second narrated demo, directly under the hero: what gets built, what it
 * costs and where to try the free demos, said by the person who builds it.
 * Captions are burned into the video, so there is no separate track.
 */
export default function DemoVideo() {
  return (
    <section className="bleed border-t border-rule" aria-labelledby="demo-video-heading">
      <div className="container mx-auto px-4 py-3xl md:py-4xl">
        <div className="max-w-[46ch]">
          <h2 id="demo-video-heading" className="font-display text-serif-lg text-foreground">
            What I build and what it costs, in <em className="italic">47 seconds</em>
          </h2>
          <p className="mt-lg text-body-lg text-muted-foreground">
            The systems I build for trades and field operations, what they cost, and
            the free demos you can try before you pay for anything.
          </p>
        </div>

        <video
          className="mt-2xl aspect-video w-full max-w-4xl border border-rule bg-card"
          src="/videos/vivancedata-demo.mp4"
          controls
          playsInline
          preload="metadata"
          aria-label="VivanceData demo video"
        />
      </div>
    </section>
  );
}
