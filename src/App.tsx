import {order} from './data'
import './App.css'
import { useState } from 'react';
import type { ProcessingStage } from './domain/order';
import OrderHeader from './components/OrderHeader';
import PayerDetails from './components/PayerDetails';
import OrderItems from './components/OrderItems';
import DemoControls from './components/DemoControls';
import OrderProgress from './components/OrderProgress';
import { getScenarioItems } from './domain/order-scenarios';
import { getOrderSummary } from './domain/order-summary';

function App() {
    const [stage, setStage] = useState<ProcessingStage>('partialOffer');
    const scenarioItems = getScenarioItems(order.items, stage);
    const scenarioOrder = {
        ...order,
        ...getOrderSummary(scenarioItems),
        items: scenarioItems,
    }

    return (
        <main>
            <OrderHeader
                order={scenarioOrder}
                invoiceAvailable={stage === 'partialOffer'}
            />
            <PayerDetails payer={order.payer}/>
            <OrderProgress
                stage={stage}
                processedCount={scenarioOrder.processedCount}
                totalCount={scenarioOrder.totalCount}
            />
            <OrderItems items={scenarioItems} />
            <DemoControls stage={stage} onStageChange={setStage} />
        </main>
    )
}

export default App
