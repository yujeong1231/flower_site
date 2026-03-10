import Image from "next/image"
import { Flower2, Truck, Gift, Sparkles } from "lucide-react"

const features = [
  {
    icon: Flower2,
    title: "신선한 꽃",
    description: "매일 아침 직접 경매에서 엄선한 최상급 꽃만을 사용합니다.",
  },
  {
    icon: Truck,
    title: "당일 배송",
    description: "오전 주문 시 서울 전 지역 당일 무료 배송해 드립니다.",
  },
  {
    icon: Gift,
    title: "맞춤 포장",
    description: "특별한 날을 위한 프리미엄 기프트 패키징을 제공합니다.",
  },
  {
    icon: Sparkles,
    title: "플로리스트 직접 제작",
    description: "10년 경력의 전문 플로리스트가 한 다발 한 다발 직접 제작합니다.",
  },
]

export function Seasonal() {
  return (
    <section id="seasonal" className="py-24 lg:py-32 bg-secondary">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-24">
          {/* Large feature */}
          <div className="relative overflow-hidden rounded-sm aspect-[4/3] lg:aspect-auto lg:row-span-2">
            <Image
              src="/images/shop-interior.jpg"
              alt="플레르 아뜰리에 내부 전경"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-10">
              <p className="text-sm uppercase tracking-[0.3em] text-card/80 mb-3">
                Spring 2026
              </p>
              <h3 className="font-serif text-3xl lg:text-4xl text-card mb-3 text-balance">
                봄의 이야기를
                <br />
                꽃으로 전하다
              </h3>
              <p className="text-card/80 text-sm leading-relaxed max-w-sm">
                2026년 봄 시즌 컬렉션이 새롭게 찾아왔습니다.
                따스한 봄 감성을 담은 특별한 꽃다발을 만나보세요.
              </p>
            </div>
          </div>

          {/* Stats cards */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-card rounded-sm p-6 lg:p-8 flex flex-col justify-between border border-border/50">
              <p className="font-serif text-4xl lg:text-5xl text-accent">8+</p>
              <div className="mt-4">
                <p className="font-medium text-foreground text-sm">경력 연수</p>
                <p className="text-xs text-muted-foreground mt-1">전문 플로리스트</p>
              </div>
            </div>
            <div className="bg-card rounded-sm p-6 lg:p-8 flex flex-col justify-between border border-border/50">
              <p className="font-serif text-4xl lg:text-5xl text-accent">12K+</p>
              <div className="mt-4">
                <p className="font-medium text-foreground text-sm">누적 주문</p>
                <p className="text-xs text-muted-foreground mt-1">행복한 고객님들</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-card rounded-sm p-6 lg:p-8 flex flex-col justify-between border border-border/50">
              <p className="font-serif text-4xl lg:text-5xl text-accent">50+</p>
              <div className="mt-4">
                <p className="font-medium text-foreground text-sm">꽃 품종</p>
                <p className="text-xs text-muted-foreground mt-1">다양한 선택지</p>
              </div>
            </div>
            <div className="bg-card rounded-sm p-6 lg:p-8 flex flex-col justify-between border border-border/50">
              <p className="font-serif text-4xl lg:text-5xl text-accent">4.9</p>
              <div className="mt-4">
                <p className="font-medium text-foreground text-sm">고객 만족도</p>
                <p className="text-xs text-muted-foreground mt-1">평균 별점</p>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="flex flex-col gap-12">
          <div className="text-center flex flex-col items-center gap-4">
            <p className="text-sm uppercase tracking-[0.3em] text-accent font-medium">
              Why Choose Us
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground text-balance">
              플레르를 선택하는 이유
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="flex flex-col items-center text-center gap-4 p-6"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
                  <feature.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-serif text-lg text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
