import React from 'react'
import { FaCamera } from "react-icons/fa";

const Account = () => {
  return (
    <>
        <div className="p-6">
          <h2 className="text-lg font-semibold mb-4">Account Settings</h2>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <img
                src="https://i.pravatar.cc/100"
                alt="profile"
                className="w-16 h-16 rounded-full"
              />
              <div className="absolute bottom-0 right-0 bg-purple-600 text-white p-1 rounded-full cursor-pointer">
                <FaCamera size={14} />
              </div>
            </div>
            <div>
              <h3 className="font-bold">Marry Doe</h3>
              <p className="text-sm text-gray-500">Marry@Gmail.Com</p>
            </div>
          </div>
    
          <p className="mt-4 text-gray-600 text-sm leading-relaxed">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy
            Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
          </p>
        </div>
      
    </>
  )
}

export default Account
