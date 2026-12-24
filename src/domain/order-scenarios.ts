import type {OrderItem, ProcessingStage} from './order';

export function getScenarioItems(
    items: OrderItem[],
    stage: ProcessingStage,
): OrderItem[] {
    if (stage === 'partialOffer') {
        return items;
    }
    return items.map((item, index) => {
        if (stage === 'matching' && index < 5) {
            return item;
        }
        return {
            ...item,
            status: 'pending',
            supplierName: null,
            supplierSku: null,
            unitPriceKopecks: null,
            lineTotalKopecks: null,
            shippingEta: null
        }
    })
}