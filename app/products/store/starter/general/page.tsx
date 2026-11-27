import type { Metadata } from "next"
import { StoreStarterDetail } from "@/components/products/store-starter-pages"

export const metadata: Metadata = {
  title: "门店通通用入门版 - 生活服务门店 198 元版",
  description: "维双云门店通通用入门版适合美业、按摩足疗、汽车美容、宠物洗护、家政保洁等非餐饮生活服务门店。",
  alternates: { canonical: "https://wsy.fkw.com/products/store/starter/general" },
}

export default function Page() {
  return <StoreStarterDetail versionKey="general" />
}

