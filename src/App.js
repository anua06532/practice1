import React from 'react';
import EmployeeCard from './components/EmployeeCard';
import ProductCard from './components/ProductCard';
import StudentCard from './components/StudentCard';
import EmployeeId from './components/EmployeeId';
import Counter from './components/Counter';
import CounterDec from './components/CounterDec';
import Attendance from './components/Attendence';

function EmployeeID() {
  return (
  <>
      <EmployeeId
     info={[{
        id: 101,
        name: "Anu",
        designation: "Frontend Developer",
        experience: "Fresher",
        skills: ["HTML", "CSS", "JavaScript"]
      }]}
      />
    </>
  )
}


function greet() {
  alert("Hello Anu");
}

function App() {
  return (
    <div className="App">
      <EmployeeCard
        skills={[
          "HTML",
          "CSS",
          "JavaScript"
        ]}

        employee={
          {
            name: "Anu",
            age: 24,
            city: "Bangalore"
          }
        }

        greet={greet}
      />
      <Product />

      <StudentManagement />

      <EmployeeID />
      
      <Counter/>

     <CounterDec/>

     <Attendance />
      
    </div>
  );
}

function Product() {
  return (
    <>
      <h2>Product</h2>
      <ProductCard title="Laptop" price="60000" />;
    </>
  )

}

function StudentManagement() {
  return (
    <>
      <h2>Student Management</h2>
      <StudentCard

        data={[
          {
            name: "Anu",
            course: "B.Sc",
            percentage: 85
          },
          {
            name: "Rahul",
            course: "BCA",
            percentage: 90
          },
          {
            name: "Meera",
            course: "B.Com",
            percentage: 82
          }
        ]}
      />
    </>

  )
}


export default App;