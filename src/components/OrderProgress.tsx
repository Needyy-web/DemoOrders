import type { ProcessingStage } from '../domain/order';

type OrderProgressProps = {
    stage: ProcessingStage;
    processedCount: number;
    totalCount: number;
};

const stageDescriptions = {
    received: {
        title: 'Заявка получена',
        completed: 'Заявка успешно принята.',
        current: 'Заявка ожидает начала обработки.',
        next: 'Менеджер приступит к подбору товаров.'
    },
    matching: {
        title: 'Подбор товаров',
        completed: 'Заявка принята, часть товаров подобрана.',
        current: 'Менеджер уточняет наличие, цены и сроки отгрузки.',
        next: 'Будет подготовлено предложение по подобранным товарам.'
    },
    partialOffer: {
        title: 'Частичное предложение готово',
        completed: 'Подготовлен счёт на подобранные товары.',
        current: 'Менеджер подбирает оставшуюся позицию.',
        next: 'После завершения подбора стоимость будет обновлена.'
    }
};

export default function OrderProgress(props: OrderProgressProps) {
    const description = stageDescriptions[props.stage];

    return (
        <section className="order-progress">
            <h2>Этап обработки заявки</h2>

            <h3>{description.title}</h3>

            <div className="progress-indicator">
                <p>
                    Подобрано {props.processedCount} из {props.totalCount} позиций
                </p>

                <progress
                    value={props.processedCount}
                    max={props.totalCount}
                    aria-label="Количество подобранных позиций"
                />
            </div>

            <dl className="progress-details">
                <div>
                    <dt>Что уже сделано</dt>
                    <dd>{description.completed}</dd>
                </div>

                <div>
                    <dt>Чем занимаемся сейчас</dt>
                    <dd>{description.current}</dd>
                </div>

                <div>
                    <dt>Чего ожидать дальше</dt>
                    <dd>{description.next}</dd>
                </div>
            </dl>

            <p>Сейчас от вас не требуется никаких действий.</p>
        </section>
    );
}