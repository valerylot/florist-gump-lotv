import { Button } from "@/components/ui/button";
import Link from "next/link";


export default function Home() {
  return (
   <main>
    <h1 className="text-6xl text-center font-bold text-violet-500">Florist Gump Flower Shop</h1>
    <Link href="/pages/bouquets">
      <Button variant="outline" size="lg" className="bg-purple-200 block mx-auto mt-10 font-semibold">Build Your Own Bouquet</Button>
    </Link>
   </main>
  );
}
