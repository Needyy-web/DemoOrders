import type { ProcessingStage } from '../domain/order';

type DemoControlsProps = {
    stage: ProcessingStage;
    onStageChange: (stage: ProcessingStage) => void;
};

export default function DemoControls(props: DemoControlsProps) {
    return (
        <section className="demo-controls">
            <h2>Демонстрация состояний</h2>

            <button onClick={() => props.onStageChange('received')}>
                Заявка получена
            </button>

            <button onClick={() => props.onStageChange('matching')}>
                Подбор товаров
            </button>

            <button onClick={() => props.onStageChange('partialOffer')}>
                Частичное предложение
            </button>

            <p>Текущее состояние: {props.stage}</p>
        </section>
    );
}