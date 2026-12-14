interface BouquetsLayoutProps{
    children : React.ReactNode;
}

const Bouquetslayout = ({ children }:BouquetsLayoutProps) => {
  return (
    <main className="p-8">
        <h1 className="mb-6 text-3xl font-bold text-center text-violet-500">Build Your Bouquet</h1>
        <p className="text-lg font-semibold">Special Bouquets For Your Special Someone For Any Occasion</p>
        {children}
    </main>
  )
}

export default Bouquetslayout