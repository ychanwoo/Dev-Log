import Image from "next/image";
import Link from "next/link";

export default function FooterPage() {
  return (
    <footer id="contact" className="border-t border-black/15 bg-[#d9d4df] py-12">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 md:grid-cols-2 md:items-end">
        <div>
          <p className="eyebrow mb-3">Let&apos;s connect</p>
          <h1 className="display-font text-4xl tracking-tight">Contact</h1>
          <p className="mt-3 max-w-sm text-sm leading-6 text-[#62616a]">프론트엔드 개발과 꾸준한 배움의 과정을 기록합니다.</p>
        </div>
        <div className="md:text-right">
          <p className="mb-3 text-sm text-[#62616a]">
          <a
            href="mailto:wooych4931@gmail.com"
            className="border-b border-[#202027] pb-1 text-[#202027] transition-colors hover:text-[#b77169]"
          >
            wooych4931@gmail.com
          </a>
          </p>
        <div className="mb-6 flex items-center md:justify-end">
          <Link
            href="https://github.com/ychanwoo"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center"
          >
            <Image
              src="/github.png"
              alt="github image"
              width={20}
              height={20}
              className="mr-2"
            />
            <span className="text-sm text-[#202027]">GitHub</span>
          </Link>
        </div>
        <p className="text-xs text-[#62616a]">© {new Date().getFullYear()} ychanwoo. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
