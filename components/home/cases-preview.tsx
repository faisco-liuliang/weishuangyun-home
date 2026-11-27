import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, CheckCircle2 } from "lucide-react"

const cases = [
  {
    company: "餐饮门店场景",
    industry: "奶茶饮品 / 小吃快餐",
    product: "餐饮入门版",
    result: "一桌一码、扫码点餐、多端收银和打印",
    quote: "外卖配送、复杂后厨和连锁管理需按其他版本确认。",
    logo: "餐",
    logoColor: "bg-orange-100 text-orange-600",
  },
  {
    company: "美业门店场景",
    industry: "美容美发 / 美甲美睫",
    product: "通用入门版",
    result: "服务展示、预约、会员信息、开单和业绩",
    quote: "适合先跑通单店基础服务链路；在线支付、储值积分和多门店需按其他版本确认。",
    logo: "教",
    logoColor: "bg-violet-100 text-violet-600",
  },
  {
    company: "家政服务场景",
    industry: "保洁 / 家电清洗 / 上门维修",
    product: "通用入门版",
    result: "服务展示、表单收集、预约和线下开单",
    quote: "自动派单、复杂调度、路线规划和深度 CRM 对接不属于入门版默认能力。",
    logo: "美",
    logoColor: "bg-rose-100 text-rose-600",
  },
  {
    company: "零售卖货场景",
    industry: "社区零售 / 轻电商",
    product: "轻商城",
    result: "商品、订单、支付、会员和营销按版本配置",
    quote: "复杂分账、多商户结算、特殊配送、多仓库和独立部署需单独评估。",
    logo: "律",
    logoColor: "bg-sky-100 text-sky-600",
  },
]

export function CasesPreview() {
  return (
    <section className="py-24 px-4 sm:px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-4">
          <div>
            <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-3">
              行业场景示例
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
              按经营问题选产品和版本
            </h2>
          </div>
          <Link
            href="/cases"
            className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors shrink-0"
          >
            查看全部场景
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {cases.map((c) => (
            <Card key={c.company} className="border-border bg-card card-hover overflow-hidden">
              <CardContent className="p-6 flex flex-col gap-4">
                <div className="flex items-start gap-4">
                  <div className={`size-12 rounded-xl flex items-center justify-center text-lg font-bold shrink-0 ${c.logoColor}`}>
                    {c.logo}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-foreground text-sm">{c.company}</h3>
                      <Badge variant="secondary" className="text-xs shrink-0">
                        {c.industry}
                      </Badge>
                      <Badge className="text-xs bg-accent text-accent-foreground shrink-0">
                        {c.product}
                      </Badge>
                    </div>
                    <p className="text-sm font-semibold text-primary mt-1">{c.result}</p>
                  </div>
                </div>

                <div className="border-l-2 border-primary/20 pl-4">
                  <p className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span><span className="font-semibold text-foreground">使用边界：</span>{c.quote}</span>
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
