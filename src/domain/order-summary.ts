import type { OrderItem } from './order';

export function getOrderSummary(items: OrderItem[]) {
  const totalCount = items.length;
  let processedCount = 0;
  let pendingCount = 0;
  let totalKopecks = 0;
  items.forEach(item => {
    if (item.status === 'matched') {
      processedCount += 1;
      if (item.lineTotalKopecks !== null) {
        totalKopecks += item.lineTotalKopecks
      }
    }
    else {
      pendingCount += 1;
    }
  })
  return {
    totalCount,
    processedCount,
    pendingCount,
    totalKopecks,
  };
};

export function formatMoney(totalKopecks: number) {
  const rubles = totalKopecks / 100;
  return `${rubles.toLocaleString('ru-RU')} ₽`
};