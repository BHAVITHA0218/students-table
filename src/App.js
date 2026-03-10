import React, { useState } from "react";
import* as XLSX from "xlsx";
import { saveAs} from "file-saver";

function App() {

const [students, setStudents] = useState([
{ name: "Ram", email: "ram@gmail.com", age: 20 },
{ name: "Ravi", email: "ravi@gmail.com", age: 22 }
]);

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [age, setAge] = useState("");

const addStudent = () => {

if(!name || !email || !age){
alert("All fields are required");
return;
}

const newStudent = {name,email,age};

setStudents([...students,newStudent]);

setName("");
setEmail("");
setAge("");

};

const deleteStudent = (index) => {

if(window.confirm("Are you sure?")){
const updated = students.filter((s,i)=> i!==index);
setStudents(updated);
}

};
const editStudent = (index) => {

const student = students[index];

setName(student.name);
setEmail(student.email);
setAge(student.age);

deleteStudent(index);

};
const downloadExcel = () => {

const worksheet = XLSX.utils.json_to_sheet(students);
const workbook = XLSX.utils.book_new();

XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

const excelBuffer = XLSX.write(workbook,{
bookType:"xlsx",
type:"array"
});

const data = new Blob([excelBuffer],{type:"application/octet-stream"});

saveAs(data,"students.xlsx");

};

return (

<div style={{padding:"20px"}}>

<h2>Students Table</h2>
<button onClick={downloadExcel}>
  Download Excel
</button>

<h3>Add Student</h3>

<input
placeholder="Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
placeholder="Age"
value={age}
onChange={(e)=>setAge(e.target.value)}
/>

<button onClick={addStudent}>Add</button>

<table border="1" style={{marginTop:"20px"}}>

<thead>
<tr>
<th>Name</th>
<th>Email</th>
<th>Age</th>
<th>Actions</th>
</tr>
</thead>

<tbody>

{students.map((s,index)=>(

<tr key={index}>
<td>{s.name}</td>
<td>{s.email}</td>
<td>{s.age}</td>
<td>
  <button onClick={()=>editStudent(index)}>
    Edit
  </button>

<button onClick={()=>deleteStudent(index)}>
Delete
</button>

</td>
</tr>

))}

</tbody>

</table>

</div>

);

}

export default App;