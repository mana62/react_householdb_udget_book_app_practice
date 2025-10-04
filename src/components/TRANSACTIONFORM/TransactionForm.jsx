// 入力フォームコンポーネント

import styles from './TransactionForm.module.css'

export function TransactionForm(props) {
    const {firstAmount, transactions, form, onChangeInput, onAddButton} = props;

    return (
    <>
            <form className={styles.form} onSubmit={onAddButton}>

            {transactions.length === 0 && (
            <div className={styles.field}>
                <label className={styles.label}>初期残高</label>
                    <input
                        type="number"
                        name="initial"
                        className={styles.input}
                        value={firstAmount}
                        onChange={onChangeInput}
                        placeholder='残高を入力してください'
                    />
            </div>
            )}

            <div className={styles.field}>
                <label className={styles.label}>カテゴリー</label>
                    <input
                        name='category'
                        onChange={onChangeInput}
                        className={styles.input}
                        type="text"
                        value={form.category}
                    />
            </div>

            <div className={styles.field}>
                <label className={styles.label}>金額</label>
                    <input
                        name='amount'
                        onChange={onChangeInput}
                        className={styles.input}
                        type="number"
                        value={form.amount}
                    />
            </div>

            <div className={styles.field}>
                <label className={styles.label}>日付</label>
                    <input
                        name='date'
                        onChange={onChangeInput}
                        className={styles.input}
                        type="date"
                        value={form.date}
                    />
            </div>

            <div className={styles.field}>
                <label className={styles.label}>タイプ</label>
                    <label>
                        <input type="radio"
                            name='type'
                            value='収入'
                            checked={form.type === '収入'}
                            onChange={onChangeInput} />
                        収入
                    </label>

                    <label>
                        <input type="radio"
                            name='type'
                            value='支出'
                            checked={form.type === '支出'}
                            onChange={onChangeInput} />
                        支出
                    </label>
            </div>

            <button className={styles.button} type="submit">追加</button>
        </form>
    </>
    )
}