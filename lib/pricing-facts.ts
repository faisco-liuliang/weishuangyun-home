export type PricingFact = {
  key: "store" | "mall" | "booking" | "education" | "website"
  name: string
  referencePrice: string
  activity: string
  scope: string
  boundary: string
  specialOffer?: string
}

/**
 * 官网价格事实底稿：只维护已确认的公开口径，具体成交以当期价格页、报价单和服务协议为准。
 */
export const pricingFacts: PricingFact[] = [
  {
    key: "store",
    name: "门店小程序",
    referencePrice: "998 元/年起（官方基础版）",
    activity: "基础版及以上买二送二",
    scope: "门店展示、预约、会员、收银、核销和基础经营管理",
    boundary: "多门店、复杂权限、深度库存、特殊履约和系统对接需按版本或方案确认",
    specialOffer: "198 元/年：维双云专属门店通内测入门版；买二送二长期有效，四年期折合 99 元/年",
  },
  {
    key: "mall",
    name: "商城小程序",
    referencePrice: "1998 元/年起（商城基础版）",
    activity: "官网版本从 3998 元/年起，部分版本买二送二",
    scope: "商品、订单、支付、会员、优惠券、分销和配送等商城能力",
    boundary: "复杂分账、多商户结算、特殊配送和独立部署需单独评估",
  },
  {
    key: "booking",
    name: "预约与表单小程序",
    referencePrice: "698 元/年起（标准版）",
    activity: "推广版 1198 元/年、商务版 1998 元/年、平台版 2998 元/年",
    scope: "展示、预约、报名、表单、消息提醒和部分支付能力",
    boundary: "复杂排班、特殊支付、平台型运营和深度接口需按版本确认",
  },
  {
    key: "education",
    name: "教育小程序",
    referencePrice: "1998 元/年起（标准版）",
    activity: "专业版 2998 元/年、旗舰版 3998 元/年、至尊版 5998 元/年；云托管费按表执行",
    scope: "课程、报名、班级学员、题库、直播录播和知识付费能力",
    boundary: "复杂教务、特殊结算、私有化和深度定制需单独评估",
  },
  {
    key: "website",
    name: "企业官网",
    referencePrice: "698 元/年/个（标准版）",
    activity: "推广版 1198 元/年、商务版 1998 元/年、平台版 2998 元/年；买断价按表执行",
    scope: "企业展示、产品内容、表单、预约和搜索基础配置",
    boundary: "设计、内容录入、域名、邮箱、翻译、投放和定制服务需按方案确认",
  },
]

export const pricingFactByKey = Object.fromEntries(
  pricingFacts.map((fact) => [fact.key, fact])
) as Record<PricingFact["key"], PricingFact>

export const pricingBoundaryNote =
  "价格为当前公开版本参考，具体功能、活动权益、第三方费用、实施服务和最终成交条件以当期价格页、报价单及服务协议为准。"

export const storeStarterVersions = [
  {
    key: "general",
    name: "门店通通用入门版",
    price: "198 元/年",
    activity: "买二送二长期有效，四年期折合 99 元/年",
    suitableFor: "美容美发、美甲美睫、按摩足疗、汽车美容、宠物洗护、家政保洁、摄影婚庆和瑜伽健身等非餐饮生活服务门店",
    capabilities: [
      "基础门店展示和表单信息收集",
      "多端预约与会员信息管理",
      "开单收银与员工业绩统计",
      "承接线上预约、到店或上门服务、开单收银和业绩核算的基础链路",
    ],
    boundaries: [
      "多门店管理、复杂会员营销、进销存和深度系统对接不属于入门版默认能力",
    ],
  },
  {
    key: "restaurant",
    name: "门店通餐饮入门版",
    price: "198 元/年",
    activity: "买二送二长期有效，四年期折合 99 元/年",
    suitableFor: "奶茶饮品、咖啡甜品、小吃快餐及其他需要扫码点餐和多端收银的中小餐饮门店",
    capabilities: [
      "一桌一码与小程序扫码点餐",
      "PC、安卓、收银台和手机多端收银",
      "餐饮小票、杯贴等打印",
      "会员信息管理与会员档案沉淀",
    ],
    boundaries: [
      "外卖配送、复杂后厨管理、进销存和连锁总部管理需按其他版本或方案确认",
    ],
  },
] as const
