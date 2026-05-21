function EmployeePreview({
employee
}) {

if(!employee){

return (
<div className="placeholder">

Select Employee

</div>
)

}

return (

<div>

<h2>{employee.name}</h2>

<p>{employee.email}</p>

<p>{employee.position}</p>

<p>{employee.department}</p>

</div>

)

}

export default EmployeePreview