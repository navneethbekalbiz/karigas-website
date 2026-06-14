/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function StatsRow() {
  return (
    <section className="bg-[var(--color-bg-primary)] px-4 sm:px-8 md:px-12 py-16 sm:py-24">
      <div className="max-w-screen-xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 pb-12 border-b border-black/10">
        
        <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
          <span className="font-sans font-medium text-5xl md:text-7xl text-black tracking-tighter mb-2">15+</span>
          <span className="font-sans text-xs uppercase tracking-widest text-[#555] font-semibold">Years Of Legacy</span>
        </div>

        <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
          <span className="font-sans font-medium text-5xl md:text-7xl text-black tracking-tighter mb-2">6,585+</span>
          <span className="font-sans text-xs uppercase tracking-widest text-[#555] font-semibold">Finished Projects</span>
        </div>

        <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
          <span className="font-sans font-medium text-5xl md:text-7xl text-black tracking-tighter mb-2">6,500+</span>
          <span className="font-sans text-xs uppercase tracking-widest text-[#555] font-semibold">Happy Clients</span>
        </div>

        <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
          <span className="font-sans font-medium text-5xl md:text-7xl text-black tracking-tighter mb-2">1<span className="text-3xl align-top">st</span></span>
          <span className="font-sans text-xs uppercase tracking-widest text-[#555] font-semibold">Ranked Luxury Segment</span>
        </div>

      </div>
    </section>
  );
}
