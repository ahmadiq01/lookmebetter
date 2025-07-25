import React, { useState, useRef } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { PieChart, Pie, Cell } from 'recharts';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFileAlt, faUser } from '@fortawesome/free-solid-svg-icons';
import { DateRange } from 'react-date-range';
import { format } from 'date-fns';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import './DashboardStats.css';

const barData = [
  { name: '01 Jan', Registered: 300, Orders: 100 },
  { name: '02 Jan', Registered: 200, Orders: 200 },
  { name: '03 Jan', Registered: 100, Orders: 300 },
  { name: '04 Jan', Registered: 300, Orders: 100 },
  { name: '05 Jan', Registered: 350, Orders: 50 },
];

const pieData = [
  { name: 'Total Orders', value: 200, color: '#349CFF' },
  { name: 'Completed Orders', value: 950, color: '#2ECC71' },
  { name: 'Order Assigned', value: 999, color: '#F5A623' },
  { name: 'Order Pending', value: 1103, color: '#F44336' },
];

function DashboardStats() {
  const [dateRange, setDateRange] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: 'selection',
    },
  ]);
  const [showCalendar, setShowCalendar] = useState(false);
  const calendarRef = useRef(null);

  // Pie chart date range state
  const [pieDateRange, setPieDateRange] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: 'selection',
    },
  ]);
  const [showPieCalendar, setShowPieCalendar] = useState(false);
  const pieCalendarRef = useRef(null);

  // Format the date ranges for display
  const formattedRange = `${format(dateRange[0].startDate, 'dd MMM')} - ${format(dateRange[0].endDate, 'dd MMM')}`;
  const formattedPieRange = `${format(pieDateRange[0].startDate, 'dd MMM')} - ${format(pieDateRange[0].endDate, 'dd MMM')}`;

  // Close calendar if clicked outside
  React.useEffect(() => {
    function handleClickOutside(event) {
      if (calendarRef.current && !calendarRef.current.contains(event.target)) {
        setShowCalendar(false);
      }
      if (pieCalendarRef.current && !pieCalendarRef.current.contains(event.target)) {
        setShowPieCalendar(false);
      }
    }
    if (showCalendar || showPieCalendar) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showCalendar, showPieCalendar]);

  const totalPie = 1200;
  const pieAngles = pieData.map(item => (item.value / totalPie) * 360);

  return (
    <div className="dashboard-stats-grid">
      <div className="dashboard-stats-col">
        <div className="dashboard-stats-card small">
          <div className="dashboard-stats-icon">
            <FontAwesomeIcon icon={faFileAlt} />
          </div>
          <div className="dashboard-stats-info">
            <div className="dashboard-stats-value">3</div>
            <div className="dashboard-stats-label">Active Orders</div>
          </div>
        </div>
        {/* Card 2: Editors */}
        <div className="dashboard-stats-card small">
          <div className="dashboard-stats-icon user">
            <FontAwesomeIcon icon={faUser} />
          </div>
          <div className="dashboard-stats-info">
            <div className="dashboard-stats-value">17</div>
            <div className="dashboard-stats-label">Editors</div>
          </div>
        </div>
      </div>
      {/* Card 3: Registered Users vs. Orders (Bar Chart) */}
      <div className="dashboard-stats-card chart">
        <div className="dashboard-stats-header">
          <span>Registered Users vs. Orders</span>
          <div className="dashboard-stats-date" style={{ cursor: 'pointer', position: 'relative' }} onClick={() => setShowCalendar((v) => !v)}>
            {formattedRange}
            {showCalendar && (
              <div ref={calendarRef} style={{ position: 'absolute', top: '110%', right: 0, zIndex: 10 }}>
                <DateRange
                  editableDateInputs={true}
                  onChange={item => setDateRange([item.selection])}
                  moveRangeOnFirstSelection={false}
                  ranges={dateRange}
                  maxDate={new Date()}
                />
              </div>
            )}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={barData}>
            <XAxis dataKey="name" axisLine={false} tickLine={false} />
            <YAxis tickCount={5} axisLine={false} tickLine={false} />
            <Tooltip />
            <Legend verticalAlign="top" align="left" height={36} iconType="square"/>
            <Bar dataKey="Orders" fill="#7EC1FF" stackId="a" radius={[0, 0, 0, 0]} barSize={24} />
            <Bar dataKey="Registered" fill="#349CFF" stackId="a" radius={[0, 0, 0, 0]} barSize={24} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      {/* Card 4: Order Progress (Pie Chart) */}
      <div className="dashboard-stats-card chart">
        <div className="dashboard-stats-header">
          <span>Order Progress</span>
          <div className="dashboard-stats-date" style={{ cursor: 'pointer', position: 'relative' }} onClick={() => setShowPieCalendar((v) => !v)}>
            {formattedPieRange}
            {showPieCalendar && (
              <div ref={pieCalendarRef} style={{ position: 'absolute', top: '110%', right: 0, zIndex: 10 }}>
                <DateRange
                  editableDateInputs={true}
                  onChange={item => setPieDateRange([item.selection])}
                  moveRangeOnFirstSelection={false}
                  ranges={pieDateRange}
                  maxDate={new Date()}
                />
              </div>
            )}
          </div>
        </div>
        <div className="dashboard-stats-pie-wrapper">
          <div className="dashboard-stats-pie-legend">
            {pieData.map((item, idx) => (
              <div className="dashboard-stats-pie-legend-item" key={item.name}>
                <span className="legend-dot" style={{ background: item.color }}></span>
                <span className="legend-label">{item.value} {item.name}</span>
              </div>
            ))}
          </div>
          <PieChart width={160} height={160}>
            {/* Outermost ring */}
            <Pie
              data={[pieData[3]]}
              dataKey="value"
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={80}
              startAngle={90}
              endAngle={90 - pieAngles[3]}
              paddingAngle={0}
              stroke="none"
            >
              <Cell fill={pieData[3].color} />
            </Pie>
            {/* 2nd ring */}
            <Pie
              data={[pieData[2]]}
              dataKey="value"
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={69}
              startAngle={90}
              endAngle={90 - pieAngles[2]}
              paddingAngle={0}
              stroke="none"
            >
              <Cell fill={pieData[2].color} />
            </Pie>
            {/* 3rd ring */}
            <Pie
              data={[pieData[1]]}
              dataKey="value"
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={59}
              startAngle={90}
              endAngle={90 - pieAngles[1]}
              paddingAngle={0}
              stroke="none"
            >
              <Cell fill={pieData[1].color} />
            </Pie>
            {/* Innermost ring */}
            <Pie
              data={[pieData[0]]}
              dataKey="value"
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={49}
              startAngle={90}
              endAngle={90 - pieAngles[0]}
              paddingAngle={0}
              stroke="none"
            >
              <Cell fill={pieData[0].color} />
            </Pie>
            {/* Center text */}
            <text x={80} y={80} textAnchor="middle" dominantBaseline="middle" fontSize="24" fontWeight="bold" fill="#222">{totalPie}</text>
            <text x={80} y={100} textAnchor="middle" dominantBaseline="middle" fontSize="14" fill="#888">Orders</text>
          </PieChart>
        </div>
      </div>
    </div>
  );
}

export default DashboardStats; 