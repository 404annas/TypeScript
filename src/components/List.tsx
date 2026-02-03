import type { Types } from "../types"
import { Card } from "./Card"

interface ListProps {
    items: Types[]
}

export function List({ items }: ListProps) {
    return (
        <>
            {items.map((items) => (
                <Card key={items.id} name={items.name} price={items.price} isSpecial={items.price > 30}/>
            ))}
        </>
    )
}

export default List