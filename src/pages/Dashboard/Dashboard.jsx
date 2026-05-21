// eslint-disable-next-line no-unused-vars
import React from "react";
import Chart from "react-apexcharts";
import DashboardLayout from "../../components/layout/DashboardLayout";

const employees = [
  {
    name: "John Doe",
    role: "Developer",
    dept: "IT Department",
    date: "May 21, 2025",
    // Replace with actual image URLs as needed
    avatar: "https://img.freepik.com/free-photo/portrait-smiling-handsome-man-eyeglasses_171337-4853.jpg?semt=ais_hybrid&w=740&q=80" 
  },
  {
    name: "Jane Smith",
    role: "UI/UX Designer",
    dept: "Design Department",
    date: "May 20, 2025",
    avatar: "https://t4.ftcdn.net/jpg/01/93/84/25/360_F_193842588_Oe7qZ7HejoIzyXZwaIiQBY6sjuU96nPK.jpg"
  },
  {
    name: "Michael Johnson",
    role: "HR Manager",
    dept: "HR Department",
    date: "May 19, 2025",
    avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9U8FOSiaKA_PBwckl6QuOy44HMh3BkXE2Gw&sc"
  },
  {
    name: "Emily Davis",
    role: "Data Analyst",
    dept: "Analytics Department",
    date: "May 18, 2025",
    avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcE_Rfl68GN6HH2Kw57eoMGZaFgFPr3A5mmA&s"
  }
];

function Dashboard() {
  // Chart configurations matching the smooth area curve of your design
  const chartOptions = {
    chart: {
      type: 'area',
      toolbar: { show: false },
      sparkline: { enabled: false }
    },
    dataLabels: { enabled: false },
    stroke: {
      curve: 'smooth',
      width: 3,
      colors: ['#3b82f6'] // Blue line matching design
    },
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.25,
        opacityTo: 0.05,
        stops: [0, 90, 100]
      }
    },
    xaxis: {
      categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { colors: '#9ca3af', fontSize: '12px' } }
    },
    yaxis: {
      min: 0,
      max: 300,
      tickAmount: 6,
      labels: { style: { colors: '#9ca3af', fontSize: '12px' } }
    },
    grid: {
      borderColor: '#f1f5f9',
      strokeDashArray: 4,
      yaxis: { lines: { show: true } },
      xaxis: { lines: { show: false } }
    },
    tooltip: { enabled: true }
  };

  const chartSeries = [
    {
      name: 'Employees',
      data: [120, 160, 210, 260, 200, 130, 110] // Sample data mimicking your design curve
    }
  ];

  return (
    <DashboardLayout>
      <div className="dashboardHeader">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back, Admin! Here's what's happening.</p>
        </div>
        <button className="dateBtn">
          📅 May 21, 2025
        </button>
      </div>

      <div className="cards">
        <div className="dashboardCard">
          <div className="circle blue">👥</div>
          <div>
            <h5>Total Employees</h5>
            <h2>256</h2>
            <span className="trend positive">↑ 12.5% from last month</span>
          </div>
        </div>

        <div className="dashboardCard">
          <div className="circle green">🟢</div>
          <div>
            <h5>Active Employees</h5>
            <h2>210</h2>
            <span className="trend positive">↑ 8.3% from last month</span>
          </div>
        </div>

        <div className="dashboardCard">
          <div className="circle purple">📅</div>
          <div>
            <h5>Attendance Today</h5>
            <h2>92%</h2>
            <span className="trend positive">↑ 6.4% from yesterday</span>
          </div>
        </div>

        <div className="dashboardCard">
          <div className="circle orange">🏢</div>
          <div>
            <h5>Departments</h5>
            <h2>12</h2>
            <span className="trend neutral">No change</span>
          </div>
        </div>
      </div>

      <div className="dashboardBody">
        <div className="overview">
          <div className="title">
            <h3>Employee Overview</h3>
            <select>
              <option>This Week</option>
            </select>
          </div>
          <div className="chart-container" style={{ width: '100%', height: 300 }}>
            {/* Real functional ApexChart instead of the empty div */}
            <Chart 
              options={chartOptions} 
              series={chartSeries} 
              type="area" 
              height="100%" 
            />
          </div>
        </div>

        <div className="recent">
          <div className="title">
            <h3>Recent Employees</h3>
            <span className="view-all">View All</span>
          </div>

          {employees.map((emp, index) => (
            <div key={index} className="emp">
              <div className="avatar-container">
                {/* Replaced placeholder icon with clean circular image element */}
                <img 
                  src={emp.avatar} 
                  alt={emp.name} 
                  className="avatar-img" 
                  style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
                />
              </div>
              <div className="emp-details">
                <h4>{emp.name}</h4>
                <p>{emp.role}</p>
              </div>
              <div className="emp-dept">
                <p>{emp.dept}</p>
              </div>
              <small className="emp-date">
                {emp.date}
              </small>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;