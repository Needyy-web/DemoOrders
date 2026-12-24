export type ItemStatus = 'matched' | 'pending'
export type PaymentStatus = 'unpaid' | 'paid'

export type OrderItem = {
  id: number
  clientName: string
  supplierName: string | null
  supplierSku: string | null
  quantity: number
  unit: string
  unitPriceKopecks: number | null
  lineTotalKopecks: number | null
  shippingEta: string | null
  status: ItemStatus
}

export type Order = {
  number: string
  paymentStatus: PaymentStatus
  processedCount: number
  totalCount: number
  currency: 'RUB'
  totalKopecks: number
  payer: {
    name: string
    inn: string
    kpp: string
    address: string
    email: string
    isFictional: boolean
    note: string
  }
  invoice: {
    number: string
    filename: string
    url: string
    isTraining: boolean
    note: string
  }
  items: OrderItem[]
  processingNote: string
}

export type ProcessingStage = 'received' | 'matching' | 'partialOffer';