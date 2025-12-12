import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Content */}
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center bg-white rounded-2xl p-12 border border-gray-200 shadow-lg max-w-md mx-4">
          <div className="text-8xl mb-6 animate-twinkle">🚀</div>
          <h1 className="text-6xl font-bold mb-4 text-gray-800">404</h1>
          <p className="text-xl text-gray-600 mb-6 font-cairo">
            عذراً! لم نتمكن من العثور على هذه الصفحة في الفضاء الرقمي
          </p>
          <p className="text-gray-500 mb-8">
            Oops! This page is lost in the digital universe
          </p>
          <a
            href="/"
            className="inline-block bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/30"
          >
            العودة إ��ى الصفحة الرئيسية
          </a>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
