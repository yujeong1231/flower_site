import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

const collections = [
  {
    title: "로맨틱 블러쉬",
    description: "부드러운 핑크 장미와 안개꽃이 만들어내는 로맨틱한 순간",
    price: "65,000원~",
    image: "/images/bouquet-1.jpg",
    tag: "베스트셀러",
  },
  {
    title: "내추럴 엘레강스",
    description: "화이트 튤립과 라벤더의 우아한 조화",
    price: "78,000원~",
    image: "/images/bouquet-2.jpg",
    tag: "신상품",
  },
  {
    title: "보헤미안 가든",
    description: "드라이플라워와 팜파스 그라스의 자연스러운 아름다움",
    price: "55,000원~",
    image: "/images/bouquet-3.jpg",
    tag: "인기",
  },
  {
    title: "그랑 부르고뉴",
    description: "깊은 버건디와 크림색 장미의 럭셔리 부케",
    price: "120,000원~",
    image: "/images/bouquet-4.jpg",
    tag: "프리미엄",
  },
]

export function Collections() {
  return (
    <section id="collections" className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div className="flex flex-col gap-4">
            <p className="text-sm uppercase tracking-[0.3em] text-accent font-medium">
              Our Collections
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground text-balance">
              큐레이션 컬렉션
            </h2>
          </div>
          <p className="text-muted-foreground leading-relaxed max-w-md">
            매 시즌 엄선된 꽃들로 완성되는 시그니처 컬렉션을 만나보세요.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {collections.map((item) => (
            <article
              key={item.title}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm mb-5">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-500" />
                <span className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm text-xs uppercase tracking-wider text-foreground px-3 py-1.5 rounded-sm">
                  {item.tag}
                </span>
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="bg-card/90 backdrop-blur-sm rounded-full p-2">
                    <ArrowUpRight className="h-4 w-4 text-foreground" />
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg text-foreground group-hover:text-accent transition-colors duration-300">
                    {item.title}
                  </h3>
                  <span className="text-sm font-medium text-accent">{item.price}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
