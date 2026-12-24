import type {Order} from '../domain/order';
import {formatMoney, getOrderSummary} from '../domain/order-summary';

type OrderHeaderProps = {
    order: Order;
    invoiceAvailable: boolean;
};

export default function OrderHeader(props: OrderHeaderProps) {
    const order = props.order;
    const summary = getOrderSummary(order.items);

    let paymentLabel = 'Оплата пока не требуется';

    if (props.invoiceAvailable) {
        if (order.paymentStatus === 'paid') {
            paymentLabel = 'Оплачено';
        } else {
            paymentLabel = 'Не оплачено';
        }
    }

    return (
        <header className="order-header">
            <div className="order-information">
                <h1>Заявка №{order.number}</h1>

                <p>
                    Подобрано {summary.processedCount} из {summary.totalCount} позиций
                </p>

                <span className="payment-status">{paymentLabel}</span>
            </div>

            <div className="order-total">
                <p>Предварительная стоимость</p>

                <strong>
                    {summary.processedCount > 0
                        ? formatMoney(summary.totalKopecks)
                        : 'Не рассчитана'}
                </strong>

                {summary.pendingCount > 0 && (
                    <p>Итог может измениться: не все позиции подобраны.</p>
                )}

                {props.invoiceAvailable ? (
                    <a
                        className="invoice-download"
                        href={order.invoice.url}
                        download={order.invoice.filename}
                    >
                        Скачать счёт (PDF)
                    </a>
                ) : (
                    <p>Счёт пока не сформирован</p>
                )}

                {props.invoiceAvailable && (
                    <p className="invoice-note">{order.invoice.note}</p>
                )}
            </div>
        </header>
    );
}