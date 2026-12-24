import type { OrderItem } from '../domain/order';
import { formatMoney } from '../domain/order-summary';

type OrderItemsProps = {
    items: OrderItem[];
};

export default function OrderItems(props: OrderItemsProps) {
    const items = props.items;

    return (
        <section className="order-items">
            <h2>Состав заявки ({items.length} позиций)</h2>

            <div className="table-container">
                <table className="items-table">
                    <thead>
                    <tr>
                        <th>№</th>
                        <th>Запрошено вами</th>
                        <th>Подобрано менеджером</th>
                        <th>Кол-во</th>
                        <th>Цена за ед.</th>
                        <th>Сумма</th>
                        <th>Срок отгрузки</th>
                    </tr>
                    </thead>

                    <tbody>
                    {items.map(item => (
                        <tr key={item.id} className={item.status}>
                            <td>{item.id}</td>
                            <td>{item.clientName}</td>

                            <td>
                                {item.supplierName ?? 'Ожидает подбора'}
                            </td>

                            <td>{item.quantity} {item.unit}</td>

                            <td>
                                {item.unitPriceKopecks !== null
                                    ? formatMoney(item.unitPriceKopecks)
                                    : '—'}
                            </td>

                            <td>
                                {item.lineTotalKopecks !== null
                                    ? formatMoney(item.lineTotalKopecks)
                                    : 'Не рассчитано'}
                            </td>

                            <td>
                                {item.shippingEta ?? 'Уточняется'}
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}