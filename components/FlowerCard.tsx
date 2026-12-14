import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

interface FlowerCardProps {
    name: string;
    color: string;
    price: number;
}

const FlowerCard = ({ name, color, price }: FlowerCardProps) => {
    return (
        <Card className="border border-violet-800">
            <CardHeader>
                <CardTitle className="text-2xl font-bold">
                    {name}
                </CardTitle>
            </CardHeader>
            <CardContent className="flex justify-between">
                <p className="text-lg">{color}</p>
                <p className="text-lg">${price.toFixed(2)}</p>
            </CardContent>
        </Card>
    )
}

export default FlowerCard