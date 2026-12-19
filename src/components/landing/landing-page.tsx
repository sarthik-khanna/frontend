type LandingPageProps = { onSignIn: () => void; onJoin: () => void };

const NAV_ITEMS = ["Nav 1", "Nav 2", "Nav 3", "Nav 4"];

/** The Lo-Fi landing page. Its placeholder look is the design, not a to-do. */
export function LandingPage({ onSignIn, onJoin }: LandingPageProps) {
  return (
    <div className="type-inter min-h-screen bg-[#fafafa]">
      <header className="flex items-center justify-between gap-4 bg-[#f5f5f5] px-6 py-4 text-[14px]">
        <div role="img" aria-label="Creators.app" className="h-6 w-[110px] bg-[#bfbfbf]" />
        <nav aria-label="Main" className="hidden gap-8 bg-white text-[#737373] md:flex">
          {NAV_ITEMS.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </nav>
        <div className="flex items-center gap-6">
          <button type="button" onClick={onSignIn} className="text-[#1f1f1f]">
            Sign In
          </button>
          <button type="button" onClick={onJoin} className="rounded bg-[#1f1f1f] px-4 py-2 text-[#f5f5f5]">
            Join as a Creator
          </button>
        </div>
      </header>

      <main className="flex min-h-[1331px] flex-col items-center gap-5 px-6 py-24 text-center">
        <p className="text-[12px] tracking-[0.1em] text-[#8c8c8c]">PLACEHOLDER EYEBROW TEXT</p>
        <h1 className="max-w-[760px] text-[36px] font-bold text-[#333] sm:text-[48px]">
          Lo-Fi Dummy Headline Goes Here
        </h1>
        <p className="max-w-[560px] text-[18px] text-[#737373]">
          Placeholder supporting copy for the dummy landing page. This text stands in for real
          messaging until content is finalized.
        </p>
        <div className="flex gap-3 text-[14px]">
          <button type="button" onClick={onJoin} className="rounded bg-[#4d4d4d] px-6 py-3 text-[#f5f5f5]">
            Get Started
          </button>
          <span className="rounded border border-[#bfbfbf] bg-white px-6 py-3 text-[#4d4d4d]">
            Learn More
          </span>
        </div>
        <div className="flex aspect-[1000/460] w-full max-w-[1000px] items-center justify-center bg-[#d9d9d9] text-[12px] tracking-[0.05em] text-[#8c8c8c]">
          IMAGE PLACEHOLDER
        </div>
      </main>
    </div>
  );
}
