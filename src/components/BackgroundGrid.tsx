
const BackgroundGrid = () => {
    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            {/* Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:3rem_3rem]" />

            {/* Top glow */}
            <div className="absolute top-[10%] left-[-10%] h-[40vw] w-[40vw] rounded-full bg-primary/10 blur-[120px]" />

            {/* Bottom glow */}
            <div className="absolute bottom-[10%] right-[-10%] h-[30vw] w-[30vw] rounded-full bg-primary/10 blur-[100px]" />

            {/* Center soft radial light */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04),transparent_55%)]" />
        </div>
    );
};

export default BackgroundGrid;