import styles from './TransactionTable.module.css';

export function TransactionTable(props) {
    const {transactions, onDeleteButton} = props;

    return (
    <>
    <table className={styles.table}>
        <thead>
            <tr>
                <th className={styles.th}>カテゴリー</th>
                <th className={styles.th}>金額</th>
                <th className={styles.th}>日付</th>
                <th className={styles.th}>削除</th>
            </tr>
        </thead>
        <tbody>
            {transactions.map((item, index) => (
            <tr key={index}>
                <td className={styles.td}>{item.category}</td>
                <td className={styles.td}>{item.amount}</td>
                <td className={styles.td}>{item.date}</td>
                <td className={styles.td}>
                <button className={styles.button} onClick={() => onDeleteButton(index)}>削除</button>
                </td>
            </tr>
            ))}
        </tbody>
    </table>
    </>
    )
}