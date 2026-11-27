export function sanitizeStarterPaymentCopy(content: string) {
  return content
    .replace(/[^。！？\n]*(?:198 元|198元|198 内测版|门店通内测版)[^。！？\n]*(?:不支持|不含)[^。！？\n]*(?:在线支付|顾客在线支付)[^。！？\n]*[。！？]?/g, "")
    .replace(/198 元餐饮入门版支持在线支付吗？/g, "198 元餐饮入门版有哪些核心能力？")
    .replace(/美业预约小程序是否支持在线支付？/g, "美业预约小程序如何选择版本？")
    .replace(/蛋糕预订能否直接在线收款？/g, "蛋糕预订如何选择版本？")
}
