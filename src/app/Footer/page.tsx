import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";

export default function FooterPage() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-[#202027] px-5 py-16 text-[#f5f2ed] sm:px-8 lg:px-12 lg:py-24">
      <div className="pointer-events-none absolute -right-24 -top-28 h-[25rem] w-[25rem] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-5 -top-5 h-[17.5rem] w-[17.5rem] rounded-full border border-white/10" />
      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-white/15 pb-14 lg:grid-cols-[.75fr_1.25fr] lg:items-end lg:pb-18">
          <div>
            <p className="eyebrow mb-5 text-[#aaa6b0]">Let&apos;s connect</p>
            <p className="max-w-xs text-sm leading-6 text-[#bcb8c1]">Thoughtful interfaces, applied AI, and notes from the work in between.</p>
            <p className="mt-8 text-xs tracking-[0.16em] text-[#88838f]">CHEONAN · SAN MARCOS</p>
          </div>
          <div className="lg:justify-self-end lg:text-right">
            <h2 className="display-font max-w-2xl text-5xl leading-[.94] tracking-[-0.045em] sm:text-6xl lg:text-7xl">Let&apos;s make<br /><em className="font-normal text-[#d8a8a2]">something useful.</em></h2>
            <a href="mailto:wooych4931@gmail.com" className="mt-8 inline-flex items-center gap-3 border-b border-[#f5f2ed]/70 pb-2 text-lg transition-colors hover:border-[#d8a8a2] hover:text-[#d8a8a2] sm:text-xl">wooych4931@gmail.com <ArrowUpRight size={18} /></a>
          </div>
        </div>
        <div className="flex flex-col gap-8 py-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-wrap gap-3">
            <a href="mailto:wooych4931@gmail.com" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm transition-colors hover:bg-white hover:text-[#202027]"><Mail size={15} /> Email</a>
            <a href="https://github.com/ychanwoo" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm transition-colors hover:bg-white hover:text-[#202027]"><Github size={15} /> GitHub</a>
            <a href="https://www.linkedin.com/in/youngchan-woo/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm transition-colors hover:bg-white hover:text-[#202027]"><Linkedin size={15} /> LinkedIn</a>
          </div>
          <div className="text-xs leading-5 text-[#88838f] sm:text-right"><p>© {new Date().getFullYear()} Youngchan Woo.</p><p>Built as a personal dev log.</p></div>
        </div>
      </div>
    </footer>
  );
}
