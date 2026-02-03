import './App.css'
import { Card } from './components/Card.tsx'
import { Counter } from './components/Counter.tsx'

import type { Types } from './types.ts'
import List from './components/List.tsx'
import { OrderForm } from './components/OrderForm.tsx'
import { CardSimple } from './components/CardSimple.tsx'

const menu: Types[] = [
  { id: 1, name: "Masala", price: 30 },
  { id: 2, name: "Ginger", price: 50 },
  { id: 3, name: "Lemon", price: 20 }
]

function App() {
  return (
    <>
      <div>
        <h1>Vite + TypeScript</h1>
        <Card name="Headphones" price={5000} />
      </div>
      <div>
        <Counter />
      </div>
      <div>
        <List items={menu} />
      </div>
      <div>
        <OrderForm onSubmit={(order) => {
          console.log("Placed:", order.name, order.cups)
        }} />
      </div>
      <div>
        <CardSimple title='Learning Typescript' footer={<button>Order Now</button>}/>
      </div>
    </>
  )
}

export default App
