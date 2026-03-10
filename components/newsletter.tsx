"use client"

import { useState } from "react"
import { Send } from "lucide-react"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail("")
    }
  }

  return (
    <section id="contact" className="py-24 lg:py-32 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center flex flex-col items-center gap-6">
          <p className="text-sm uppercase tracking-[0.3em] text-primary-foreground/60">
            Newsletter
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-primary-foreground text-balance">
            꽃 소식을 받아보세요
          </h2>
          <p className="text-primary-foreground/70 leading-relaxed max-w-md">
            매주 새로운 시즌 컬렉션, 특별 할인 정보, 그리고 플로리스트의
            꽃 이야기를 이메일로 보내드립니다.
          </p>

          {submitted ? (
            <div className="bg-primary-foreground/10 rounded-sm px-8 py-4 mt-4">
              <p className="text-primary-foreground font-medium">
                구독해 주셔서 감사합니다!
              </p>
              <p className="text-sm text-primary-foreground/60 mt-1">
                곧 아름다운 꽃 소식을 보내드리겠습니다.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 w-full max-w-md mt-4"
            >
              <label htmlFor="newsletter-email" className="sr-only">이메일 주소</label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="이메일 주소를 입력하세요"
                className="flex-1 bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 px-5 py-3 text-sm rounded-sm focus:outline-none focus:border-primary-foreground/40 transition-colors"
                required
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-primary-foreground text-primary px-6 py-3 text-sm font-medium rounded-sm hover:opacity-90 transition-opacity shrink-0"
              >
                구독하기
                <Send className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
