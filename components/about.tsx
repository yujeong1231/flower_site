export function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div className="flex flex-col gap-6">
            <p className="text-sm uppercase tracking-[0.3em] text-accent font-medium">
              Our Story
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground text-balance leading-tight">
              꽃으로 전하는
              <br />
              진심의 이야기
            </h2>
            <div className="flex flex-col gap-4 text-muted-foreground leading-relaxed">
              <p>
                플레르 아뜰리에는 2018년 서울 한남동에서 시작된 프리미엄 플라워 스튜디오입니다.
                저희는 매일 아침 화훼시장에서 직접 엄선한 최상급 꽃만을 사용하며,
                한 다발 한 다발에 정성과 이야기를 담습니다.
              </p>
              <p>
                결혼식, 프로포즈, 생일, 기념일 등 인생의 특별한 순간마다
                꽃으로 감동을 전하는 것이 저희의 사명입니다.
                10년 경력의 전문 플로리스트가 당신만의 특별한 꽃다발을 만들어 드립니다.
              </p>
            </div>
          </div>

          {/* Process */}
          <div className="flex flex-col gap-0">
            {[
              {
                step: "01",
                title: "꽃 엄선",
                desc: "매일 아침 경매에서 최상급 꽃을 직접 선별합니다.",
              },
              {
                step: "02",
                title: "디자인 상담",
                desc: "고객님의 이야기를 듣고 맞춤 디자인을 제안합니다.",
              },
              {
                step: "03",
                title: "정성 제작",
                desc: "전문 플로리스트가 한 송이 한 송이 정성을 담아 제작합니다.",
              },
              {
                step: "04",
                title: "안전 배송",
                desc: "꽃의 신선함을 지키며 안전하게 배송해 드립니다.",
              },
            ].map((item, index) => (
              <div
                key={item.step}
                className={`flex gap-6 py-8 ${
                  index !== 3 ? "border-b border-border" : ""
                }`}
              >
                <span className="font-serif text-3xl text-accent/40 shrink-0 w-12">
                  {item.step}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-serif text-lg text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
