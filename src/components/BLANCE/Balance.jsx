// 残高・収入・支出コンポーネント

import styles from './Balance.module.css'
export function Balance(props) {
    const {amount, income, expense} = props;
    return (
    <>
        <div className={styles.balance}>
                <p className={styles.text}>残高:
                    <span className={styles.amount}>{amount}円</span></p>
                <p className={styles.text}>収入:
                    <span className={styles.income}>{income}円</span></p>
                <p className={styles.text}>支出:
                    <span className={styles.expense}>{expense}円</span></p>
        </div>
    </>
    )
}