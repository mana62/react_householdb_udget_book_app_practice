import './App.css'
import { format } from 'date-fns'
import { ja } from 'date-fns/locale'
import { Title } from './components/TITLE/Title'
import styles from './components/TITLE/Title.module.css'
import { Balance } from './components/BLANCE/Balance'
import { TransactionForm } from './components/TRANSACTIONFORM/TransactionForm'
import { TransactionTable } from './components/TRANSACTIONTABLE/TransactionTable'
import { useState } from 'react'

function App() {
  const [form, setForm] = useState({
    category: "",
    amount: "",
    date: "",
    type: "支出",
  });

  const [transactions, setTransaction] = useState([]);
  // 初期残高
  const [firstAmount, setFirstAmount] = useState('');

  // 入力された時
  const onChangeInput = (e) => {
    const { name, value } = e.target;

    if (name === 'initial') {
      setFirstAmount(Number(value));
    } else {
      setForm({
        ...form,
        [name]: value
      });
    }
  }

  // 追加ボタン時
  const onAddButton = (e) => {
    e.preventDefault();
    setTransaction([...transactions, form]);

    setForm({
      category: "",
      amount: "",
      date: "",
      type: "支出",
    });
  }

  // 削除ボタン時
  const onDeleteButton = (index) => {
    setTransaction(transactions.filter((_, i) => i !== index));
  }

  // 収入
  const income = transactions
    .filter(item => item.type === '収入')
    .reduce((sum, item) => sum + Number(item.amount), 0);

  // 支出
  const expense = transactions
    .filter(item => item.type === '支出')
    .reduce((sum, item) => sum + Number(item.amount), 0);

  // 残高
  const amount = firstAmount + income - expense;

  return (
    <>
      <Title className={styles.title}>家計簿app</Title>

      <div className='card1'>
        <p>{format(new Date(), 'yyyy-MM-dd (EEEE)', {locale: ja })}</p>

        <Balance
          income={income}
          expense={expense}
          amount={amount}
        />

        <TransactionForm
          form={form}
          onChangeInput={onChangeInput}
          onAddButton={onAddButton}
          firstAmount={firstAmount}
          transactions={transactions}/>
      </div>

      <div className='card2'>
        <TransactionTable
          transactions={transactions}
          onDeleteButton={onDeleteButton}
        />
      </div>
    </>
  )
}

export default App
