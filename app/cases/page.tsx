import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "行业场景示例 - 维双云小程序使用场景",
  description:
    "查看维双云在美业、家政、健身瑜伽、餐饮和零售等行业的经营场景示例。页面展示的是功能匹配和选型参考，不代表特定客户经营结果。",
  keywords: ["维双云场景示例", "门店小程序", "预约小程序", "餐饮小程序", "轻商城"],
  alternates: { canonical: "https://wsy.fkw.com/cases" },
  openGraph: {
    url: "https://wsy.fkw.com/cases",
    title: "行业场景示例 - 维双云小程序使用场景",
    description: "按真实经营问题查看维双云产品和版本如何匹配，不使用未经证明的客户量和增长数据。",
  },
}

const scenarios = [
  {
    industry: "美业门店",
    title: "从服务展示到预约、到店和员工业绩",
    product: "门店通通用入门版",
    href: "/solutions/beauty",
    steps: ["展示门店、项目、营业时间和联系方式", "收集预约和简单会员信息", "完成线下开单收银和基础员工业绩统计"],
    boundary: "顾客在线支付、储值积分、复杂会员营销和多门店管理需按其他版本确认。",
  },
  {
    industry: "家政服务",
    title: "把服务类型、地址、时间和联系方式收齐",
    product: "门店通通用入门版",
    href: "/solutions/home-services",
    steps: ["展示服务项目和服务范围", "通过预约或表单收集基础需求", "集中记录客户预约并用于线下开单"],
    boundary: "自动派单、复杂人员调度、路线规划和深度 CRM 对接需单独评估。",
  },
  {
    industry: "健身瑜伽",
    title: "先承接体验课、私教咨询和到店服务",
    product: "门店通通用入门版",
    href: "/solutions/fitness-yoga",
    steps: ["展示场馆、课程方向和教练信息", "收集体验课或私教咨询预约", "记录基础会员信息和线下开单业绩"],
    boundary: "在线购课、自动排课、复杂课表、储值卡和多场馆管理需按正式版本确认。",
  },
  {
    industry: "餐饮门店",
    title: "从一桌一码到多端收银和小票打印",
    product: "门店通餐饮入门版",
    href: "/solutions/restaurant",
    steps: ["按桌台生成扫码点餐入口", "使用 PC、安卓、收银台或手机端收银", "打印餐饮小票或杯贴并建立基础会员档案"],
    boundary: "外卖配送、复杂后厨和连锁总部管理需按其他版本确认。",
  },
  {
    industry: "零售卖货",
    title: "从商品、订单到会员和营销活动",
    product: "轻商城小程序",
    href: "/products/mall",
    steps: ["展示商品、规格和售卖信息", "承接在线下单和订单处理", "按版本使用会员、优惠券和营销能力"],
    boundary: "复杂分账、多商户结算、特殊配送、多仓库和独立部署需单独评估。",
  },
]

export default function CasesPage() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <section className="border-b border-border bg-blue-50/60 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">行业场景示例</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight text-foreground sm:text-5xl">按真实经营问题选产品和版本</h1>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
              以下内容是行业经营场景和功能匹配参考，不代表特定客户的实际经营结果。选型时应同时核对业务流程、版本功能和服务边界。
            </p>
          </div>
        </section>

        <section className="bg-background px-4 py-16 sm:px-6">
          <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
            {scenarios.map((scenario) => (
              <Card key={scenario.industry} className="border-border bg-card">
                <CardContent className="flex h-full flex-col p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge className="bg-primary text-primary-foreground">{scenario.industry}</Badge>
                    <Badge variant="secondary">{scenario.product}</Badge>
                  </div>
                  <h2 className="mt-5 text-2xl font-bold leading-9 text-foreground">{scenario.title}</h2>
                  <ul className="mt-5 space-y-3">
                    {scenario.steps.map((step) => (
                      <li key={step} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 rounded-xl border border-orange-200 bg-orange-50 p-4 text-sm leading-6 text-slate-700">
                    <span className="font-semibold text-orange-800">使用边界：</span>{scenario.boundary}
                  </div>
                  <Link href={scenario.href} className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                    查看完整场景说明 <ArrowRight className="size-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="border-t border-border bg-slate-950 px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">先演示真实流程，再确认版本</h2>
            <p className="mt-4 text-sm leading-7 text-slate-300">建议使用真实或脱敏资料测试展示、预约、点餐、收银、会员和后台操作流程。</p>
            <Link href="/pricing" className="mt-7 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
              查看价格与版本 <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
