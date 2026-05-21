import { useEffect, useState } from "react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import EmployeeTable from "../../components/employee/EmployeeTable";
import EmployeeFilter from "../../components/employee/EmployeeFilter";
import Pagination from "../../components/employee/Pagination";

function Employees() {

const [employees, setEmployees] = useState([]);

const [search, setSearch] = useState("");

const [department, setDepartment] =
useState("");

const [loading, setLoading] =
useState(true);

const [currentPage, setCurrentPage] =
useState(1);

const itemsPerPage = 5;

useEffect(() => {

fetch(
"https://jsonplaceholder.typicode.com/users"
)

.then((res) =>
res.json()
)

.then((data) => {

const formatted = data.map(
(emp) => ({

id: emp.id,

name: emp.name,

email: emp.email,

department:
emp.company.name,

status:
Math.random() > 0.5
? "Active"
: "Inactive"

})
);

setEmployees(formatted);

setLoading(false);

})

.catch(() =>
setLoading(false)
);

}, []);

const filtered =
employees.filter((emp) =>

emp.name
.toLowerCase()
.includes(
search.toLowerCase()
)

&&

(
department === ""

||

emp.department ===
department
)

);

const start =
(currentPage - 1)
*
itemsPerPage;

const paginated =
filtered.slice(
start,
start + itemsPerPage
);

const totalPages =
Math.ceil(
filtered.length
/
itemsPerPage
);

return (

<DashboardLayout>

<div className="employeeHeader">

<h1>
Employees
</h1>

<button className="addBtn">

+ Add Employee

</button>

</div>

<EmployeeFilter

search={search}

setSearch={setSearch}

department={department}

setDepartment={
setDepartment
}

/>

{

loading

?

(
<h2>
Loading...
</h2>
)

:

(

<>

<EmployeeTable

employees={
paginated
}

/>

<Pagination

currentPage={
currentPage
}

setCurrentPage={
setCurrentPage
}

totalPages={
totalPages
}

/>

</>

)

}

</DashboardLayout>

);

}

export default Employees;