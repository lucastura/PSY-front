import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
    const location = useLocation();

    useEffect(() => {
        console.error(
            "404 Error: User attempted to acess non-existent route:",
            location.pathname
        );
    }, [location.pathname]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="text-center">
                <img src="/img/404-Error.jpg" />
                <p className="text-x1 text-gray-600 mb-4">Oops! Page not found!!!</p>
                <Button asChild className="transition-transform hover:scale-105">
                <a href="/" className="text-blue-500 hover:text-blue-700 underLine">
                Return to Home
                </a>
                </Button>
            </div>
        </div>
    )
}

export default NotFound;