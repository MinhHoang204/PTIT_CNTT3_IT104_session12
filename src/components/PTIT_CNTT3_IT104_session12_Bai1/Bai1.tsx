import React from 'react'

export default function Bai1() {
  const courses = ["HTML", "CSS", "JavaScript", "ReactJS"];
  return (
    <div className="max-w-md mx-auto bg-white p-4">
      <h2 className="text-lg font-bold mb-2">Danh sách khóa học</h2>
      <ol className="list-decimal list-inside space-y-1">
        {courses.map((course, index) => (
          <li key={index}>{course}</li>
        ))}
      </ol>
    </div>
  )
}
