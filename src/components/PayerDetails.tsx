import type { Order } from '../domain/order';

type PayerDetailsProps = {
    payer: Order['payer'];
};

export default function PayerDetails(props: PayerDetailsProps) {
    const payer = props.payer;

    return (
        <section className="payer-details">
            <h2>Реквизиты покупателя</h2>

            <dl className="payer-information">
                <div>
                    <dt>Организация</dt>
                    <dd>{payer.name}</dd>
                </div>

                <div>
                    <dt>ИНН / КПП</dt>
                    <dd>{payer.inn} / {payer.kpp}</dd>
                </div>

                <div>
                    <dt>Адрес</dt>
                    <dd>{payer.address}</dd>
                </div>

                <div>
                    <dt>Электронная почта</dt>
                    <dd>{payer.email}</dd>
                </div>
            </dl>
        </section>
    );
}