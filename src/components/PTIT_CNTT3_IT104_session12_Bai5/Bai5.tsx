import React from 'react'

interface User {
  firstName: string;
  lastName: string;
}

export default function Bai5() {
  const user: User = {
    firstName: "Nguyễn Văn",
    lastName: "Nam",
  };

  const formatName = (u: User): string => {
    return `${u.firstName} ${u.lastName}`;
  };

  return (
    <div style={{ padding: "20px", fontSize: "18px" }}>
      <h2>Họ và tên đầy đủ:</h2>
      <p>{formatName(user)}</p>
    </div>
  )
}
