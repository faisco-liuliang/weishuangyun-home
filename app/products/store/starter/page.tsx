import type { Metadata } from "next"
import { StoreStarterOverview } from "@/components/products/store-starter-pages"

export const metadata: Metadata = {
  title: "198 元门店通内测入门版 - 通用版与餐饮版",
  description: "维双云专属门店通内测入门版参考价格 198 元/年，分为通用入门版和餐饮入门版，买二送二长期有效。",
  alternates: { canonical: "https://wsy.fkw.com/products/store/starter" },
}

export default function Page() {
  return <StoreStarterOverview />
}

