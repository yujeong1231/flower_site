import { MapPin, Phone, Clock, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="flex flex-col gap-4 lg:col-span-1">
            <span className="font-serif text-2xl text-foreground">Fleur Atelier</span>
            <p className="text-sm text-muted-foreground leading-relaxed">
              당신의 특별한 순간을 꽃으로 완성합니다.
              <br />
              프리미엄 플라워 아뜰리에.
            </p>
            <div className="flex gap-3 mt-2">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-accent transition-all"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <p className="text-sm font-medium uppercase tracking-wider text-foreground">
              바로가기
            </p>
            <nav className="flex flex-col gap-3">
              {["컬렉션", "시즌 추천", "정기 구독", "웨딩 서비스", "기업 서비스"].map(
                (link) => (
                  <a
                    key={link}
                    href="#"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link}
                  </a>
                )
              )}
            </nav>
          </div>

          {/* Support */}
          <div className="flex flex-col gap-4">
            <p className="text-sm font-medium uppercase tracking-wider text-foreground">
              고객 지원
            </p>
            <nav className="flex flex-col gap-3">
              {["배송 안내", "교환/환불", "자주 묻는 질문", "꽃 관리 팁", "이용 약관"].map(
                (link) => (
                  <a
                    key={link}
                    href="#"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link}
                  </a>
                )
              )}
            </nav>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <p className="text-sm font-medium uppercase tracking-wider text-foreground">
              매장 정보
            </p>
            <div className="flex flex-col gap-4 text-sm text-muted-foreground">
              <div className="flex gap-3">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-accent" />
                <span>서울 용산구 한남대로 42길 23</span>
              </div>
              <div className="flex gap-3">
                <Phone className="h-4 w-4 shrink-0 mt-0.5 text-accent" />
                <span>02-1234-5678</span>
              </div>
              <div className="flex gap-3">
                <Clock className="h-4 w-4 shrink-0 mt-0.5 text-accent" />
                <span>
                  매일 10:00 - 20:00
                  <br />
                  일요일 12:00 - 18:00
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            {'2026 Fleur Atelier. All rights reserved.'}
          </p>
          <p className="text-xs text-muted-foreground">
            {'Made with love & flowers'}
          </p>
        </div>
      </div>
    </footer>
  )
}
