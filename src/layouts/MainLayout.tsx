import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const MainLayout = () => {
    return (
        <>
                <div className="flex-grow w-full relative">
                    <div className="fixed inset-0 pointer-events-none z-0">
                        <div className="absolute inset-0 bg-[linear-gradient(to_right,#29204b1a_1px,transparent_1px),linear-gradient(to_bottom,#29204b1a_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
                        <div className="absolute top-[10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-primary/10 blur-[120px]"></div>
                        <div className="absolute bottom-[10%] right-[-10%] w-[30vw] h-[30vw] rounded-full bg-primary/10 blur-[100px]"></div>
                    </div>
                </div>
            <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden z-10">
                <Navbar />
                <main className="flex-grow flex flex-col items-center w-full">
                    <div className="w-full max-w-[1440px] px-6 md:px-10">
                        <Outlet />
                    </div>
                </main>
                <Footer />
            </div>
        </>
    );
};

export default MainLayout;
