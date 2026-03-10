import Image from "next/image"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20">
      <div className="mx-auto max-w-7xl w-full px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="flex flex-col gap-8 order-2 lg:order-1">
            <p className="text-sm uppercase tracking-[0.3em] text-accent font-medium">
              Premium Flower Atelier
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.1] text-foreground text-balance">
              당신의 특별한 순간을
              <br />
              <span className="italic">꽃</span>으로 완성합니다
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-md">
              계절의 아름다움을 담은 프리미엄 플라워 아뜰리에.
              한 송이 한 송이 정성을 담아 당신만의 이야기를 전합니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href="#collections"
                className="group inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 text-sm font-medium tracking-wide hover:opacity-90 transition-all duration-300 rounded-sm"
              >
                컬렉션 보기
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center justify-center gap-2 border border-border text-foreground px-8 py-4 text-sm font-medium tracking-wide hover:bg-secondary transition-all duration-300 rounded-sm"
              >
                아뜰리에 소개
              </a>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative order-1 lg:order-2">
            <div className="relative aspect-[4/5] lg:aspect-[3/4] overflow-hidden rounded-sm">
              <Image
                src="/images/hero-bouquet.jpg"
                alt="아름다운 프리미엄 꽃다발"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 lg:-bottom-6 lg:-left-6 bg-card px-6 py-4 shadow-lg rounded-sm border border-border/50">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-1">Since</p>
              <p className="font-serif text-2xl text-foreground">2018</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
