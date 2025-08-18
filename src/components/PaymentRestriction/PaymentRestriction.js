'use client';
import { useState } from 'react';

export default function PaymentRestriction() {
  const [showDevInfo, setShowDevInfo] = useState(false);

  return (
    <div className="fixed inset-0 z-[9999] bg-gradient-to-br from-gray-900 via-red-900/20 to-gray-900 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white/95 backdrop-blur-xl border border-red-200 rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden transform transition-all duration-300">
        
        {/* Header with Icon */}
        <div className="bg-gradient-to-r from-red-500 to-red-600 px-6 py-8 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-red-600/20 backdrop-blur-sm"></div>
          <div className="relative z-10">
            <div className="w-20 h-20 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center border-4 border-white/30">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-white">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" fill="currentColor"/>
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">🚫 Website Restricted By Developer</h1>
            <p className="text-white/95 text-base font-medium">Due To Incomplete Payments Of Development</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="px-6 py-6 text-center">
          {/* Warning Notice */}
          <div className="bg-gradient-to-r from-red-50 to-orange-50 border-l-4 border-red-500 p-5 rounded-xl mb-6 text-left shadow-sm">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">!</span>
                </div>
              </div>
              <div>
                <p className="text-red-800 font-semibold mb-2 text-base">
                  Site owner must complete payment by <span className="font-bold">August 20, 2025</span>
                </p>
                <p className="text-red-700 text-sm">
                  ⚠️ All website data will be permanently deleted after this date
                </p>
              </div>
            </div>
          </div>

          {/* Payment Button */}
          <button
            onClick={() => setShowDevInfo(!showDevInfo)}
            className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] border border-blue-500/30"
          >
            <span className="flex items-center justify-center space-x-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/>
              </svg>
              <span>Make Payment Now</span>
            </span>
          </button>

          {/* Payment QR Modal */}
          {showDevInfo && (
            <div className="mt-6 max-h-80 md:max-h-96 overflow-y-auto bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl border border-gray-200 shadow-inner">
              <div className="p-4 md:p-5">
                <h3 className="text-gray-800 text-lg font-bold mb-4 flex items-center justify-center space-x-2 sticky top-0 bg-gradient-to-br from-gray-50 to-blue-50 py-2 rounded-t-2xl z-10">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-blue-600">
                    <path d="M3 3h6v6H3V3zm2 2v2h2V5H5zm10-2h6v6h-6V3zm2 2v2h2V5h-2zM3 15h6v6H3v-6zm2 2v2h2v-2H5zm13 0h2v2h-2v-2zm0-4h2v2h-2v-2zm-8 0h2v2h-2v-2zm0 4h2v2h-2v-2zm4 0h2v2h-2v-2zm-8-8h2v2h-2V9z"/>
                  </svg>
                  <span>Payment QR Code</span>
                </h3>
                
                                 <div className="bg-white rounded-xl p-3 md:p-4 shadow-sm border border-gray-100 block mx-auto w-fit">
                   <img 
                     src="/img/due_payment.jpg" 
                     alt="Payment QR Code" 
                     className="w-48 h-48 md:w-64 md:h-64 lg:w-72 lg:h-72 object-contain mx-auto rounded-lg"
                   />
                 </div>
                
                <div className="mt-4 space-y-3">
                  <p className="text-gray-700 font-medium text-sm text-center">📱 Scan with any UPI app</p>
                  <p className="text-gray-600 text-xs text-center">Google Pay • PhonePe • Paytm • BHIM</p>
                  
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <p className="text-blue-800 font-semibold text-sm mb-1">UPI ID:</p>
                    <p className="text-blue-900 font-bold text-sm md:text-base break-all">9102122537@ptyes</p>
                  </div>
                  
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <p className="text-green-800 font-semibold text-sm mb-1">Phone Number:</p>
                    <p className="text-green-900 font-bold text-sm md:text-base">9102122537</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gradient-to-r from-gray-100 to-gray-200 px-6 py-4 text-center border-t border-gray-200">
          <p className="text-gray-600 text-sm font-medium">
            ✅ Access will be restored immediately after payment
          </p>
        </div>
      </div>
    </div>
  );
}
