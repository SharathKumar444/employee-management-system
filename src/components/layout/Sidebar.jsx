import {
NavLink
} from "react-router-dom";

import {
FaHome,
FaUsers,
FaBuilding,
FaCalendar,
FaCog
}
from "react-icons/fa";

function Sidebar() {

return (

<div className="sidebar">

<div>

<h2 className="logo">
EEMS
</h2>

<ul>

<li>
<NavLink
to="/dashboard"
className="navItem"
>
<FaHome />
Dashboard
</NavLink>
</li>

<li>
<NavLink
to="/employees"
className="navItem"
>
<FaUsers />
Employees
</NavLink>
</li>

<li>
<NavLink
to="/departments"
className="navItem"
>
<FaBuilding />
Departments
</NavLink>
</li>

<li>
<NavLink
to="/attendance"
className="navItem"
>
<FaCalendar />
Attendance
</NavLink>
</li>

<li>
<NavLink
to="/settings"
className="navItem"
>
<FaCog />
Settings
</NavLink>
</li>

</ul>

</div>

</div>

);

}



<div className="sidebar-profile">
    <div className="profile-avatar">👤</div>
    <div className="profile-info">
      <h4>Admin User</h4>
      <p>Administrator</p>
    </div>
  </div>







export default Sidebar;