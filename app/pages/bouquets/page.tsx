import FlowerCard from '@/components/FlowerCard'
import { flowers } from '@/lib/flower'

const page = () => {
  return (
    <div className="grid grid-cols-4 gap-5 p-5">
        {flowers.map((flower, index) => (
            <FlowerCard 
                key = {index}
                name = {flower.name}
                color = {flower.color}
                price = {flower.price}
            />
        ))}
    </div>
  )
}

export default page