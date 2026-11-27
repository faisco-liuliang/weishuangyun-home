import type { Metadata } from "next"
import { StoreStarterDetail } from "@/components/products/store-starter-pages"

export const metadata: Metadata = {
  title: "门店通餐饮入门版 - 扫码点餐与多端收银 198 元版",
  description: "维双云门店通餐饮入门版支持一桌一码、扫码点餐、多端收银、小票或杯贴打印和会员信息管理。",
  alternates: { canonical: "https://wsy.fkw.com/products/store/starter/restaurant" },
}

export default function Page() {
  return <StoreStarterDetail versionKey="restaurant" />
}

