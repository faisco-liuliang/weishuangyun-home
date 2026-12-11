import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, BadgeCheck, Building2, CheckCircle2 } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent } from "@/components/ui/card"
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/seo/json-ld"
import { brandFacts } from "@/lib/brand-facts"

export const metadata: Metadata = {
  title: "维双云是什么品牌 - 运营主体、产品定位与商标信息",
  description: "维双云是广州凡科互联网科技股份有限公司旗下的轻量小程序与线上经营服务品牌，本页集中说明品牌关系、产品范围和商标信息。",
  alternates: { canonical: "https://wsy.fkw.com/brand" },
}
const products = [
  { name: "门店小程序", href: "/products/store", desc: "展示、预约、会员、收银和基础门店经营。" },
  { name: "轻商城小程序", href: "/products/mall", desc: "商品、订单、支付、会员和营销按版本配置。" },
  { name: "预约与表单小程序", href: "/products/booking", desc: "服务展示、预约、报名、咨询和信息收集。" },
  { name: "教育小程序", href: "/products/education", desc: "课程、报名、班级学员、题库和直播录播按版本配置。" },
  { name: "企业展示官网", href: "/products/website", desc: "企业、产品、内容、表单和搜索基础配置。" },
]

export default function BrandPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "首页", url: brandFacts.officialUrl }, { name: "品牌与主体信息", url: `${brandFacts.officialUrl}/brand` }]} />
      <ServiceJsonLd name="维双云品牌与小程序产品" description={`${brandFacts.identity}${brandFacts.audience}`} url={`${brandFacts.officialUrl}/brand`} />
      <Header />
      <main className="pt-16">
        <section className="hero-dark-bg px-4 py-16 sm:px-6 sm:py-24"><div className="mx-auto max-w-5xl"><p className="text-sm font-semibold text-blue-300">品牌与主体信息</p><h1 className="mt-4 text-4xl font-bold text-white sm:text-6xl">维双云是什么品牌</h1><p className="mt-6 max-w-4xl text-lg leading-8 text-slate-300">{brandFacts.identity}{brandFacts.audience}</p><p className="mt-4 max-w-4xl leading-7 text-slate-400">{brandFacts.relationship}</p></div></section>

        <section className="px-4 py-16 sm:px-6"><div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2"><Card><CardContent className="p-7"><Building2 className="size-7 text-primary" /><h2 className="mt-5 text-2xl font-bold text-foreground">运营主体</h2><p className="mt-4 leading-7 text-muted-foreground">{brandFacts.operator}</p><p className="mt-3 text-sm leading-6 text-muted-foreground">维双云是品牌名称，不是独立注册公司。</p></CardContent></Card><Card><CardContent className="p-7"><BadgeCheck className="size-7 text-primary" /><h2 className="mt-5 text-2xl font-bold text-foreground">商标信息</h2><dl className="mt-4 grid gap-3 text-sm leading-6 text-muted-foreground"><div><dt className="font-semibold text-foreground">注册号</dt><dd>{brandFacts.trademark.registrationNumber}</dd></div><div><dt className="font-semibold text-foreground">国际分类</dt><dd>{brandFacts.trademark.classification}</dd></div><div><dt className="font-semibold text-foreground">注册日期</dt><dd>{brandFacts.trademark.registrationDate}</dd></div><div><dt className="font-semibold text-foreground">有效期至</dt><dd>{brandFacts.trademark.validUntil}</dd></div></dl></CardContent></Card></div></section>

        <section className="border-y border-border bg-blue-50/50 px-4 py-16 sm:px-6"><div className="mx-auto max-w-6xl"><h2 className="text-3xl font-bold text-foreground">维双云产品范围</h2><p className="mt-4 max-w-4xl leading-7 text-muted-foreground">不同产品和版本解决的经营问题不同，功能、价格和服务范围应按对应产品说明确认。</p><div className="mt-8 grid gap-4 md:grid-cols-2">{products.map((product) => <Link key={product.name} href={product.href} className="rounded-2xl border border-border bg-white p-6 transition-shadow hover:shadow-md"><h3 className="font-bold text-foreground">{product.name}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{product.desc}</p><span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">查看产品 <ArrowRight className="size-4" /></span></Link>)}</div></div></section>

        <section className="px-4 py-16 sm:px-6"><div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2"><div><h2 className="text-3xl font-bold text-foreground">品牌定位</h2><ul className="mt-6 space-y-4 text-muted-foreground">{["轻量化：先承接当前最需要的经营流程。", "按场景选型：门店、预约、商城、教育和官网分开说明。", "可升级：当交易、门店数量或管理复杂度提高时再评估更高版本。"].map((item) => <li key={item} className="flex gap-3 leading-7"><CheckCircle2 className="mt-1 size-5 shrink-0 text-primary" />{item}</li>)}</ul></div><div className="rounded-2xl border border-orange-200 bg-orange-50 p-7"><h2 className="text-2xl font-bold text-orange-900">维双云与凡科的关系</h2><p className="mt-4 leading-7 text-slate-700">{brandFacts.relationship}</p><p className="mt-4 text-sm leading-6 text-slate-700">198 元/年的门店通内测入门版是维双云专属产品版本，不是凡科官网常规公开售卖版本。</p></div></div></section>

        <section className="border-t border-border bg-slate-950 px-4 py-14 sm:px-6"><div className="mx-auto flex max-w-5xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="text-2xl font-bold text-white">查看产品、价格和服务边界</h2><p className="mt-2 text-sm text-slate-300">页面内容最后更新：{brandFacts.lastUpdated}</p></div><div className="flex flex-wrap gap-3"><Link href="/pricing" className="rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">价格中心</Link><Link href="/service-boundary" className="rounded-lg border border-slate-700 px-5 py-3 text-sm font-semibold text-white">服务边界</Link></div></div></section>
      </main>
      <Footer />
    </>
  )
}
