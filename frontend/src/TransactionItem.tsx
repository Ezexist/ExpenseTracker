interface TransactionItemProps {
    name: string;
    amount: number;
}

function TransactionItem(props: TransactionItemProps) {
    return (
        <div>
            <h3>{props.name}</h3>
            <p>{props.amount} UAH</p>
        </div>
    );
}

export default TransactionItem;