"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

const testimonials = [
  {
    name: "김지은",
    role: "웨딩 고객",
    content:
      "결혼식 플라워 장식을 부탁드렸는데, 상상 이상으로 아름다웠습니다. 하객분들 모두 꽃 때문에 감탄하셨어요. 특히 부케가 정말 예뻐서 평생 기억에 남을 것 같습니다.",
    rating: 5,
  },
  {
    name: "이준호",
    role: "정기 구독 고객",
    content:
      "매주 정기 배송으로 사무실에 생기를 불어넣고 있어요. 매번 다른 조합의 꽃이 와서 항상 새롭고, 직원들의 기분도 한결 좋아졌습니다. 강력 추천합니다!",
    rating: 5,
  },
  {
    name: "박서연",
    role: "프로포즈 고객",
    content:
      "프로포즈용 특별 주문을 했는데, 플로리스트 분이 직접 상담해주시며 정말 세심하게 준비해 주셨어요. 여자친구가 꽃을 보고 울었답니다. 감사합니다!",
    rating: 5,
  },
  {
    name: "최유나",
    role: "기념일 고객",
    content:
      "부모님 결혼기념일에 선물했는데, 어머니께서 너무 감동하셨어요. 배송도 시간 맞춰 정확하게 왔고, 꽃의 품질이 정말 좋았습니다. 앞으로도 계속 이용할게요.",
    rating: 5,
  },
]

export function Testimonials() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1))
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1))

  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-secondary">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center flex flex-col items-center gap-4 mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-accent font-medium">
            Testimonials
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground text-balance">
            고객님들의 이야기
          </h2>
        </div>

        <div className="mx-auto max-w-3xl">
          <div className="bg-card rounded-sm border border-border/50 p-8 lg:p-12 text-center flex flex-col items-center gap-6 relative">
            {/* Stars */}
            <div className="flex gap-1">
              {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-accent text-accent" />
              ))}
            </div>

            {/* Quote */}
            <blockquote className="font-serif text-xl lg:text-2xl text-foreground leading-relaxed italic">
              {`"${testimonials[current].content}"`}
            </blockquote>

            {/* Author */}
            <div className="flex flex-col items-center gap-1">
              <p className="font-medium text-foreground">
                {testimonials[current].name}
              </p>
              <p className="text-sm text-muted-foreground">
                {testimonials[current].role}
              </p>
            </div>

            {/* Dots */}
            <div className="flex gap-2 mt-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current
                      ? "w-8 bg-accent"
                      : "w-2 bg-border hover:bg-muted-foreground"
                  }`}
                  aria-label={`후기 ${i + 1}번으로 이동`}
                />
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-border text-foreground hover:bg-card hover:border-accent transition-all duration-300"
              aria-label="이전 후기"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-border text-foreground hover:bg-card hover:border-accent transition-all duration-300"
              aria-label="다음 후기"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
