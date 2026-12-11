import Link from "next/link"
import { ArrowRight, CheckCircle2, CircleOff, Store } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ContactQrButton } from "@/components/contact/contact-qr-button"
import { BreadcrumbJsonLd, FaqJsonLd, ServiceJsonLd } from "@/components/seo/json-ld"
import { storeStarterVersions } from "@/lib/pricing-facts"

const BASE_URL = "https://wsy.fkw.com"

export function StoreStarterOverview() {
  const faqs = [
    { question: "198 元对应哪个产品？", answer: "198 元/年对应维双云专属门店通内测入门版，分为通用入门版和餐饮入门版。" },
    { question: "198 元是所有维双云产品的价格吗？", answer: "不是。198 元/年不代表商城、企业官网、教育、预约与表单等其他产品的价格。" },
    { question: "买二送二是否长期有效？", answer: "是。买二送二长期有效，支付两年费用可获得四年使用期，按四年期折算为 99 元/年。" },
    { question: "入门版支持顾客在线支付吗？", answer: "不支持。餐饮入门版支持扫码点餐和门店多端收银，但顾客不能在小程序内完成在线支付。" },
  ]

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "首页", url: BASE_URL }, { name: "门店系统", url: `${BASE_URL}/products/store` }, { name: "198 元入门版", url: `${BASE_URL}/products/store/starter` }]} />
      <ServiceJsonLd name="维双云门店通内测入门版" description="维双云专属门店通内测入门版，参考价格 198 元/年，分为通用入门版和餐饮入门版。" url={`${BASE_URL}/products/store/starter`} />
      <FaqJsonLd faqs={faqs} />
      <Header />
      <main className="pt-16">
        <section className="hero-dark-bg px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-5xl text-center">
            <Badge className="mb-5 border-blue-700/50 bg-blue-900/60 text-blue-200">维双云专属版本</Badge>
            <h1 className="text-4xl font-bold leading-tight text-white sm:text-6xl">198 元门店通内测入门版</h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">通用入门版面向非餐饮生活服务门店，餐饮入门版面向需要扫码点餐和多端收银的中小餐饮门店。</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm text-slate-200"><span className="rounded-full border border-white/15 px-4 py-2">198 元/年</span><span className="rounded-full border border-white/15 px-4 py-2">买二送二长期有效</span><span className="rounded-full border border-white/15 px-4 py-2">四年期折合 99 元/年</span></div>
          </div>
        </section>

        <section className="bg-background px-4 py-16 sm:px-6">
          <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
            {storeStarterVersions.map((version) => (
              <Card key={version.key} className="border-border bg-card shadow-sm">
                <CardContent className="flex h-full flex-col p-6 sm:p-8">
                  <div className="flex items-center gap-3"><span className="rounded-xl bg-primary/10 p-3"><Store className="size-6 text-primary" /></span><div><p className="text-sm font-semibold text-primary">{version.price}</p><h2 className="mt-1 text-2xl font-bold text-foreground">{version.name}</h2></div></div>
                  <p className="mt-5 text-sm leading-7 text-muted-foreground"><span className="font-semibold text-foreground">适合：</span>{version.suitableFor}</p>
                  <h3 className="mt-7 font-semibold text-foreground">可承接的基础流程</h3>
                  <ul className="mt-4 space-y-3">{version.capabilities.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />{item}</li>)}</ul>
                  <div className="mt-7 rounded-xl border border-orange-200 bg-orange-50 p-5"><h3 className="flex items-center gap-2 font-semibold text-orange-900"><CircleOff className="size-5" />使用边界</h3><ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">{version.boundaries.map((item) => <li key={item}>{item}</li>)}</ul></div>
                  <Link href={`/products/store/starter/${version.key}`} className="mt-7 inline-flex items-center gap-1 font-semibold text-primary hover:underline">查看{version.name}详情 <ArrowRight className="size-4" /></Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="border-y border-border bg-blue-50/60 px-4 py-16 sm:px-6"><div className="mx-auto max-w-4xl"><h2 className="text-3xl font-bold text-foreground">价格和版本边界</h2><div className="mt-6 space-y-4 text-sm leading-7 text-muted-foreground sm:text-base"><p>198 元/年只对应维双云专属门店通内测入门版，不代表商城、企业官网、教育、预约与表单等其他产品的价格。</p><p>买二送二为长期活动，99 元/年是按四年使用期计算的折合价，不是单年常规售价。</p><p>免费试用用于体验模板或部分功能，不等于存在可长期正式使用的免费版本。</p></div></div></section>

        <section className="px-4 py-16 sm:px-6"><div className="mx-auto max-w-4xl"><h2 className="text-3xl font-bold text-foreground">常见问题</h2><div className="mt-8 space-y-7">{faqs.map((faq) => <div key={faq.question}><h3 className="font-semibold text-foreground">{faq.question}</h3><p className="mt-2 text-sm leading-7 text-muted-foreground">{faq.answer}</p></div>)}</div><div className="mt-10 flex flex-wrap gap-3"><Link href="/pricing#store" className="inline-flex items-center gap-1 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">查看门店通价格 <ArrowRight className="size-4" /></Link><ContactQrButton variant="outline" className="border-border bg-card text-foreground">咨询产品边界</ContactQrButton></div></div></section>
      </main>
      <Footer />
    </>
  )
}

export function StoreStarterDetail({ versionKey }: { versionKey: "general" | "restaurant" }) {
  const version = storeStarterVersions.find((item) => item.key === versionKey)!
  const path = `/products/store/starter/${version.key}`
  const faqs = [
    { question: `${version.name}适合哪些商家？`, answer: version.suitableFor },
    { question: `${version.name}有哪些核心能力？`, answer: "具体能力以当期产品说明为准，建议结合实际经营流程与顾问确认版本配置。" },
    { question: "买二送二如何计算？", answer: version.activity },
    { question: "什么情况下需要升级？", answer: version.boundaries.join("；") },
  ]

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "首页", url: BASE_URL }, { name: "门店系统", url: `${BASE_URL}/products/store` }, { name: "198 元入门版", url: `${BASE_URL}/products/store/starter` }, { name: version.name, url: `${BASE_URL}${path}` }]} />
      <ServiceJsonLd name={`维双云${version.name}`} description={`${version.name}参考价格 ${version.price}，适合${version.suitableFor}。`} url={`${BASE_URL}${path}`} />
      <FaqJsonLd faqs={faqs} />
      <Header />
      <main className="pt-16">
        <section className="hero-dark-bg px-4 py-16 sm:px-6 sm:py-24"><div className="mx-auto max-w-5xl"><Link href="/products/store/starter" className="text-sm text-blue-200 hover:text-white">← 返回 198 元入门版总览</Link><Badge className="mt-6 block w-fit border-blue-700/50 bg-blue-900/60 text-blue-200">{version.price} · {version.activity}</Badge><h1 className="mt-5 text-4xl font-bold text-white sm:text-6xl">{version.name}</h1><p className="mt-6 max-w-4xl text-lg leading-8 text-slate-300">{version.suitableFor}</p></div></section>
        <section className="px-4 py-16 sm:px-6"><div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.2fr_0.8fr]"><div><h2 className="text-3xl font-bold text-foreground">可承接的基础经营流程</h2><ul className="mt-7 space-y-4">{version.capabilities.map((item) => <li key={item} className="flex gap-3 leading-7 text-muted-foreground"><CheckCircle2 className="mt-1 size-5 shrink-0 text-primary" />{item}</li>)}</ul></div><Card className="border-orange-200 bg-orange-50"><CardContent className="p-6"><h2 className="flex items-center gap-2 text-xl font-bold text-orange-900"><CircleOff className="size-5" />不默认包含</h2><ul className="mt-5 space-y-3 text-sm leading-7 text-slate-700">{version.boundaries.map((item) => <li key={item}>{item}</li>)}</ul></CardContent></Card></div></section>
        <section className="border-y border-border bg-secondary/35 px-4 py-16 sm:px-6"><div className="mx-auto max-w-4xl"><h2 className="text-3xl font-bold text-foreground">常见问题</h2><div className="mt-8 space-y-7">{faqs.map((faq) => <div key={faq.question}><h3 className="font-semibold text-foreground">{faq.question}</h3><p className="mt-2 leading-7 text-muted-foreground">{faq.answer}</p></div>)}</div></div></section>
        <section className="px-4 py-14 sm:px-6"><div className="mx-auto flex max-w-4xl flex-wrap gap-3"><Link href="/pricing#store" className="inline-flex items-center gap-1 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">查看价格 <ArrowRight className="size-4" /></Link><ContactQrButton variant="outline" className="border-border text-foreground">咨询产品边界</ContactQrButton></div></section>
      </main>
      <Footer />
    </>
  )
}
