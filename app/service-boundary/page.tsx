import type { Metadata } from "next"
import Link from "next/link"
import { CheckCircle2, CircleOff } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent } from "@/components/ui/card"
import { ContactQrButton } from "@/components/contact/contact-qr-button"
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/seo/json-ld"
import { pricingFacts, storeStarterVersions } from "@/lib/pricing-facts"

const BASE_URL = "https://wsy.fkw.com"

export const metadata: Metadata = {
  title: "维双云服务范围与产品边界",
  description: "集中说明维双云门店、商城、预约、教育和企业官网等产品的常见能力、使用边界及需单独确认的服务。",
  alternates: { canonical: "https://wsy.fkw.com/service-boundary" },
}

const faqs = [
  { question: "年费是否包含页面设计和内容录入？", answer: "标准产品年费主要对应所选版本的系统功能和使用权益。页面设计、内容录入、资料整理和托管运营是否包含，以当期报价单和服务约定为准。" },
  { question: "标准 SaaS 是否包含源码和私有化部署？", answer: "不默认包含。源码、私有化、深度接口、特殊结算和大量定制需单独评估。" },
  { question: "微信认证、短信和支付等费用是否包含？", answer: "这些可能涉及第三方平台或服务商费用，是否包含及收费标准以当期产品说明、报价单和对应平台规则为准。" },
  { question: "入门版适合先承接哪些经营流程？", answer: "通用入门版可承接展示、预约、会员信息、开单收银和员工业绩；餐饮入门版可承接扫码点餐、多端收银、小票或杯贴打印和会员档案。" },
]

export default function ServiceBoundaryPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "首页", url: BASE_URL }, { name: "服务范围与边界", url: `${BASE_URL}/service-boundary` }]} />
      <FaqJsonLd faqs={faqs} />
      <Header />
      <main className="pt-16">
        <section className="hero-dark-bg px-4 py-16 sm:px-6 sm:py-24"><div className="mx-auto max-w-5xl"><p className="text-sm font-semibold text-blue-300">签约与选型前参考</p><h1 className="mt-4 text-4xl font-bold text-white sm:text-6xl">服务范围与产品边界</h1><p className="mt-6 max-w-4xl text-lg leading-8 text-slate-300">页面集中说明常见产品能力、不默认包含的需求和第三方费用边界。最终功能、价格和服务内容以当期产品说明、报价单及服务协议为准。</p></div></section>

        <section className="px-4 py-16 sm:px-6"><div className="mx-auto max-w-7xl"><h2 className="text-3xl font-bold text-foreground">产品线能力与边界</h2><div className="mt-8 grid gap-5 md:grid-cols-2">{pricingFacts.map((fact) => <Card key={fact.key}><CardContent className="p-6"><div className="flex items-start justify-between gap-4"><div><p className="text-sm font-semibold text-primary">{fact.referencePrice}</p><h3 className="mt-1 text-xl font-bold text-foreground">{fact.name}</h3></div></div><p className="mt-4 flex gap-2 text-sm leading-6 text-muted-foreground"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />{fact.scope}</p><p className="mt-3 flex gap-2 text-sm leading-6 text-slate-700"><CircleOff className="mt-0.5 size-4 shrink-0 text-orange-600" />{fact.boundary}</p>{fact.specialOffer && <p className="mt-4 rounded-lg bg-blue-50 px-4 py-3 text-sm font-medium text-primary">{fact.specialOffer}</p>}</CardContent></Card>)}</div></div></section>

        <section className="border-y border-border bg-blue-50/50 px-4 py-16 sm:px-6"><div className="mx-auto max-w-6xl"><h2 className="text-3xl font-bold text-foreground">198 元门店通入门版边界</h2><div className="mt-8 grid gap-5 lg:grid-cols-2">{storeStarterVersions.map((version) => <Card key={version.key}><CardContent className="p-6"><h3 className="text-xl font-bold text-foreground">{version.name}</h3><p className="mt-2 text-sm font-semibold text-primary">{version.price} · {version.activity}</p><ul className="mt-5 space-y-3 text-sm leading-6 text-muted-foreground">{version.capabilities.map((item) => <li key={item} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />{item}</li>)}</ul><div className="mt-5 rounded-lg border border-orange-200 bg-orange-50 p-4"><p className="font-semibold text-orange-900">不默认包含</p><ul className="mt-2 space-y-2 text-sm leading-6 text-slate-700">{version.boundaries.map((item) => <li key={item}>{item}</li>)}</ul></div></CardContent></Card>)}</div></div></section>

        <section className="px-4 py-16 sm:px-6"><div className="mx-auto max-w-4xl"><h2 className="text-3xl font-bold text-foreground">常见服务问题</h2><div className="mt-8 space-y-7">{faqs.map((faq) => <div key={faq.question}><h3 className="font-semibold text-foreground">{faq.question}</h3><p className="mt-2 leading-7 text-muted-foreground">{faq.answer}</p></div>)}</div><div className="mt-10 flex flex-wrap gap-3"><Link href="/pricing" className="rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">查看价格中心</Link><ContactQrButton variant="outline" className="border-border text-foreground">咨询实际需求</ContactQrButton></div></div></section>
      </main>
      <Footer />
    </>
  )
}

