function EmployeeCard({ employee }) {

return (

<div className="employeeCard">

<div className="cardTop">

<div className="avatar">
👤
</div>

<div>

<h3>
{employee.name}
</h3>

<p>
{employee.email}
</p>

</div>

</div>

<div className="cardInfo">

<p>

Department:
<strong>
{employee.department}
</strong>

</p>

<p>

Status:

<span
className={
employee.status === "Active"
? "active"
: "inactive"
}
>

{employee.status}

</span>

</p>

</div>

</div>

);

}

export default EmployeeCard;