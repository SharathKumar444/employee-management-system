function EmployeeTable({
employees
}){

return(

<div className="tableWrapper">

<table>

<thead>

<tr>

<th>ID</th>

<th>Name</th>

<th>Email</th>

<th>Department</th>

<th>Status</th>

</tr>

</thead>

<tbody>

{

employees.map(
(emp)=>(
<tr key={emp.id}>

<td>
{emp.id}
</td>

<td>
{emp.name}
</td>

<td>
{emp.email}
</td>

<td>
{emp.department}
</td>

<td>

<span

className={
emp.status==="Active"

?

"active"

:

"inactive"

}

>

{emp.status}

</span>

</td>

</tr>
)
)

}

</tbody>

</table>

</div>

);

}

export default EmployeeTable;