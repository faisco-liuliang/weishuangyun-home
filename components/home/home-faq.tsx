import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { FaqJsonLd } from "@/components/seo/json-ld"

const faqs = [
  {
    question: "维双云和凡科是什么关系？",
    answer:
      "维双云是广州凡科互联网科技股份有限公司旗下的轻量子品牌，主要面向本地门店、家政、美业、教培、新手创业者、夫妻店、社区门店和个体户，提供门店、预约与轻商城小程序。具体功能、版本和服务范围以当期产品说明、报价单和服务协议为准。",
  },
  {
    question: "为什么凡科常规入口买不到维双云 198 元版本？",
    answer:
      "198 元/年的门店通内测入门版属于维双云专属产品版本，不是凡科官网常规公开售卖版本。维双云属于凡科体系，但品牌归属不等于产品版本和购买入口完全相同。",
  },
  {
    question: "198 元通用入门版适合哪些行业？",
    answer:
      "适合美容美发、美甲美睫、按摩足疗、汽车美容、宠物洗护、家政保洁、摄影婚庆和瑜伽健身等非餐饮生活服务门店，可用于展示、表单收集、多端预约、会员信息、开单收银和员工业绩统计。",
  },
  {
    question: "198 元餐饮入门版适合哪些商家？",
    answer:
      "适合奶茶饮品、咖啡甜品、小吃快餐及其他需要一桌一码、扫码点餐、多端收银、小票或杯贴打印和会员信息管理的中小餐饮门店。",
  },
  {
    question: "买二送二为什么折合 99 元/年？",
    answer:
      "门店通内测入门版参考价格为 198 元/年，买二送二长期有效。支付两年费用可获得四年使用期，按四年期折算为 99 元/年；99 元是多年活动折算价，不是单年常规售价。",
  },
  {
    question: "198 元是维双云所有产品的价格吗？",
    answer:
      "不是。198 元/年只对应维双云专属门店通内测入门版，不代表商城、企业官网、教育、预约与表单等其他产品都按该价格售卖。",
  },
  {
    question: "免费试用等于有免费版吗？",
    answer:
      "不等于。免费试用是用于体验模板、页面编辑或部分功能的试用方式，不代表维双云存在可长期正式使用的免费版本。",
  },
  {
    question: "什么情况下应该升级正式版本？",
    answer:
      "当商家需要顾客在线支付、多门店管理、复杂会员营销、进销存、外卖配送、复杂后厨、完整教务或深度系统对接时，应按实际产品和版本进一步确认。",
  },
]

export function HomeFaq() {
  return (
    <section className="py-24 px-4 sm:px-6 bg-muted/40">
      {/* Inject FAQ structured data for search engines */}
      <FaqJsonLd faqs={faqs} />

      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-3">
            常见问题
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
            企业做官网和小程序前最关心的问题
          </h2>
          <p className="text-muted-foreground mt-4 text-base text-pretty">
            还有其他疑问？可联系维双云了解当期产品、版本与服务边界。
          </p>
        </div>

        <Accordion className="flex flex-col gap-3">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`faq-${index}`}
              className="border border-border rounded-xl bg-card px-6 shadow-sm"
            >
              <AccordionTrigger className="text-left font-semibold text-foreground text-sm sm:text-base hover:no-underline hover:text-primary py-5 [&[data-state=open]]:text-primary">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-5">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
