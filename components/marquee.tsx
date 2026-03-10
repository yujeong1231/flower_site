"use client"

const items = [
  "프리미엄 부케",
  "웨딩 장식",
  "드라이플라워",
  "프로포즈 꽃다발",
  "기업 정기 구독",
  "화병 & 소품",
  "시즌 컬렉션",
  "맞춤 주문",
]

export function Marquee() {
  return (
    <div className="bg-accent text-accent-foreground py-3 overflow-hidden">
      <div className="animate-marquee flex gap-8 whitespace-nowrap">
        {[...items, ...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center gap-8 text-sm tracking-wide">
            <span>{item}</span>
            <span className="text-accent-foreground/50" aria-hidden="true">
              &#10022;
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}
