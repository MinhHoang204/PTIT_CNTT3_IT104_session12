import React from 'react'

export default function Bai3() {
  const user = {
    fullName: "Nguyễn Văn A",
    gender: "Nam",
    dob: "06/03/2024",
    email: "nva@gmail.com",
    address: "Thanh Xuân, Hà Nội",
  };
  return (
    <div className="max-w-md mx-auto bg-white shadow-md rounded-lg p-6">
      <h2 className="text-center text-lg font-bold mb-4">Thông tin cá nhân</h2>
      <ul className="list-disc list-inside space-y-1">
        <li>
          Họ và tên: <span className="font-bold">{user.fullName}</span>
        </li>
        <li>
          Giới tính: <span className="font-bold">{user.gender}</span>
        </li>
        <li>
          Ngày sinh: <span className="font-bold">{user.dob}</span>
        </li>
        <li>
          Email: <span className="font-bold">{user.email}</span>
        </li>
        <li>
          Địa chỉ: <span className="font-bold">{user.address}</span>
        </li>
      </ul>
    </div>
  )
}
