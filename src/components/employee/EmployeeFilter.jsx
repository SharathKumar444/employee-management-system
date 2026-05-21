function EmployeeFilter({

search,
setSearch,

department,
setDepartment

}) {

return (

<div className="toolbar">

<input

className="searchBox"

type="text"

placeholder="Search employee..."

value={search}

onChange={(e)=>

setSearch(
e.target.value
)

}

/>

<select

className="filter"

value={department}

onChange={(e)=>

setDepartment(
e.target.value
)

}

>

<option value="">
All Departments
</option>

<option value="IT">
IT
</option>

<option value="HR">
HR
</option>

<option value="Finance">
Finance
</option>

<option value="Design">
Design
</option>

</select>

</div>

);

}

export default EmployeeFilter;