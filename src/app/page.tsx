export default function Home() {
    return (
        <div className="flex flex-col items-center justify-center h-full">

            {/* Welcome Sign */}
            <div className="flex flex-col">
                <span className="font-brand font-bold text-2xl">Welcome to..</span>
                <span className="font-brand font-bold text-6xl">BookBuds</span>
            </div>
            <div className="pt-5 italic">Discover books. Discover community.</div>
        </div>
    )
}