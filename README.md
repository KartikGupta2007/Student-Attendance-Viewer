# 📚 Student Attendance Viewer

![Demo Screenshot](src/Assets/Demo.png)

## 📋 Project Details

**Submission by:** Kartik Gupta  
**Roll No:** 25BCS10035  
**Student Mail Id:** kartik.25bcs10035@sst.scaler.com  
**Submitted to:** Mrinal Bhattacharya

---

## 📖 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [Project Flow](#project-flow)
- [Component Architecture](#component-architecture)
- [Functions & State Management](#functions--state-management)
- [How It Works](#how-it-works)
- [Technologies Used](#technologies-used)

---

## 🎯 Overview

The **Student Attendance Viewer** is a modern React-based web application designed to help educators track and manage student attendance efficiently. The application fetches student data from an API, displays it in a beautiful, interactive table, and provides powerful filtering options to identify students based on their attendance status and performance.

---

## ✨ Features

- **📊 Real-time Data Fetching**: Fetches student data from JSONPlaceholder API using Axios
- **🎨 Modern UI Design**: Beautiful gradient backgrounds, smooth animations, and professional styling
- **🔍 Smart Filtering**: Filter students by Present, Absent, or view All
- **⚠️ Low Attendance Alert**: Toggle to highlight students with attendance below 75%
- **💫 Interactive Table**: Clickable rows with hover effects and selection highlighting
- **🎯 Color-Coded Status**: Visual indicators for different attendance levels
  - **Green background**: Good attendance (≥75%)
  - **Red background**: Low attendance (<75%)
  - **Blue background**: Selected student
- **📱 Responsive Design**: Works seamlessly across different screen sizes
- **⏳ Loading State**: Animated spinner while fetching data

---

## 📁 Project Structure

```
Student_Attendance_Viewer/
│
├── public/                    # Public assets
├── src/
│   ├── Assets/               # Images and static files
│   │   ├── Demo.png
│   │   └── Favicon.png
│   │
│   ├── components/           # React components
│   │   ├── Header.jsx       # Application header
│   │   ├── Middle.jsx       # Main content with table and filters
│   │   └── Footer.jsx       # Application footer
│   │
│   ├── App.jsx              # Main App component
│   ├── App.css              # App-specific styles
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
│
├── index.html               # HTML template
├── package.json             # Dependencies and scripts
├── vite.config.js          # Vite configuration
├── eslint.config.js        # ESLint configuration
└── README.md               # This file
```

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Student_Attendance_Viewer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

The application will be available at `http://localhost:5173/` (default Vite port).

---

## 🔄 Project Flow

### High-Level Flow Diagram

```
App Initialization
       ↓
   App.jsx (Root Component)
       ↓
   ┌─────────────────────┐
   │    Header.jsx       │  → Displays app title and description
   └─────────────────────┘
       ↓
   ┌─────────────────────┐
   │    Middle.jsx       │  → Main component with all logic
   │                     │
   │  1. Initialize States
   │  2. Fetch Data (useEffect)
   │  3. Show Loading Animation
   │  4. Process Data
   │  5. Apply Filters
   │  6. Render Table
   └─────────────────────┘
       ↓
   ┌─────────────────────┐
   │    Footer.jsx       │  → Copyright and info
   └─────────────────────┘
```

### Detailed Data Flow

1. **Component Mount**: When `Middle.jsx` mounts, `useEffect` hook triggers
2. **Loading State**: `loading` state is set to `true`, displaying animated spinner
3. **API Call**: Axios makes GET request to `https://jsonplaceholder.typicode.com/users`
4. **Data Processing**: 
   - Receives 10 user objects
   - Adds random `attendance` percentage (0-100)
   - Adds random `status` ("Present" or "Absent")
5. **State Update**: Processed data stored in `students` state
6. **Loading Complete**: `loading` state set to `false`
7. **Rendering**: Table displays with all students
8. **User Interaction**: Filters and toggles modify displayed data in real-time

---

## 🏗️ Component Architecture

### 1. **App.jsx** (Root Component)
- **Purpose**: Main container that orchestrates all components
- **Functionality**: 
  - Imports and renders Header, Middle, and Footer components
  - Provides the application structure
- **No State Management**: Pure presentational component

### 2. **Header.jsx**
- **Purpose**: Application branding and description
- **Styling**: 
  - Dark background (#1f2937)
  - Green bottom border (#22c55e)
  - Professional typography
- **Content**:
  - Main title: "Student Attendance Viewer"
  - Subtitle: Brief description of purpose

### 3. **Middle.jsx** (Core Logic Component)
- **Purpose**: Handles all application logic, state, and data presentation
- **State Variables**: 5 state hooks (detailed in next section)
- **Sections**:
  1. **Filter Controls Bar**: Buttons and toggle switch
  2. **Student Table**: Dynamic data display

### 4. **Footer.jsx**
- **Purpose**: Application footer with copyright information
- **Functionality**:
  - Dynamically displays current year using `new Date().getFullYear()`
  - Provides context about the application
- **Styling**: Light gray background with centered text

---

## 🔧 Functions & State Management

### State Variables in Middle.jsx

```javascript
const [students, setStudents] = React.useState([])
```
- **Type**: Array of objects
- **Purpose**: Stores all student data fetched from API
- **Structure**: Each object contains:
  - `id`: Unique identifier
  - `name`: Student name
  - `attendance`: Percentage (0-100)
  - `status`: "Present" or "Absent"

```javascript
const [filter, setFilter] = React.useState("all")
```
- **Type**: String
- **Purpose**: Controls which students are displayed
- **Possible Values**: `"all"`, `"present"`, `"absent"`
- **Default**: `"all"`

```javascript
const [selectedStudent, setSelectedStudent] = React.useState(null)
```
- **Type**: Number or null
- **Purpose**: Tracks which student row is currently selected
- **Usage**: Highlights selected row with blue background

```javascript
const [showLowAttendance, setShowLowAttendance] = React.useState(false)
```
- **Type**: Boolean
- **Purpose**: Controls whether to show only students with attendance < 75%
- **Default**: `false`
- **Trigger**: iOS-style toggle switch

```javascript
const [loading, setLoading] = React.useState(true)
```
- **Type**: Boolean
- **Purpose**: Manages loading state during API call
- **Default**: `true` (shows spinner on initial render)
- **Changes to**: `false` after data is fetched

### Key Functions

#### 1. **Data Fetching (useEffect Hook)**
```javascript
React.useEffect(() => {
  setLoading(true);
  axios.get("https://jsonplaceholder.typicode.com/users")
    .then((res) => res.data)
    .then((data) => {
      const withAttendance = data.map((s) => ({
        ...s,
        attendance: Math.floor(Math.random() * 101),
        status: Math.random() > 0.5 ? "Present" : "Absent",
      }));
      setStudents(withAttendance);
      setLoading(false);
    })
    .catch((error) => {
      console.error("Error fetching students:", error);
      setLoading(false);
    });
}, []);
```
- **When**: Runs once when component mounts (empty dependency array `[]`)
- **What it does**:
  1. Sets loading to true
  2. Makes HTTP GET request to JSONPlaceholder API
  3. Transforms response data by adding attendance and status
  4. Updates students state with processed data
  5. Sets loading to false
  6. Handles errors gracefully

#### 2. **Filtering Logic**
```javascript
let filteredStudents = students.filter((student) => {
  if (filter === "present") return student.status === "Present";
  if (filter === "absent") return student.status === "Absent";
  return true; // "all" case
});
```
- **Purpose**: Filters students based on selected filter button
- **How**: Uses JavaScript `.filter()` method
- **Returns**: New array with matching students

#### 3. **Low Attendance Toggle**
```javascript
if (showLowAttendance) {
  filteredStudents = filteredStudents.filter(
    (s) => s.attendance < 75
  );
}
```
- **Purpose**: Further filters to show only low-attendance students
- **Threshold**: 75%
- **Combines with**: Existing filter (Present/Absent/All)

#### 4. **Row Selection Handler**
```javascript
onClick={() => setSelectedStudent(student.id)}
```
- **Trigger**: Clicking on any table row
- **Action**: Updates `selectedStudent` state with clicked student's ID
- **Effect**: Row background changes to blue

#### 5. **Hover Effects**
```javascript
onMouseEnter={(e) => {
  if (!isSelected) {
    e.currentTarget.style.background = isLow ? "#fee2e2" : "#dcfce7";
    e.currentTarget.style.transform = "scale(1.01)";
  }
}}
onMouseLeave={(e) => {
  if (!isSelected) {
    e.currentTarget.style.background = isLow ? "#fef2f2" : "#f0fdf4";
    e.currentTarget.style.transform = "scale(1)";
  }
}}
```
- **Purpose**: Adds interactive hover feedback
- **Behavior**: 
  - Darkens row color on hover
  - Slightly scales up row (1.01x)
  - Only applies if row is not selected

---

## 🎯 How It Works (Step-by-Step)

### Application Lifecycle

#### Phase 1: Initialization
1. User opens the application
2. React renders `App.jsx` component
3. `App.jsx` renders three child components: Header → Middle → Footer
4. `Middle.jsx` initializes all state variables
5. Loading state is `true` by default

#### Phase 2: Data Loading
1. Animated spinner displays (rotating circle with "Loading students...")
2. `useEffect` hook executes API call to JSONPlaceholder
3. API returns 10 user objects with basic information
4. Data transformation occurs:
   ```javascript
   // Original API data
   { id: 1, name: "Leanne Graham", ... }
   
   // After transformation
   { 
     id: 1, 
     name: "Leanne Graham", 
     attendance: 87,      // Random 0-100
     status: "Present",    // Random Present/Absent
     ...
   }
   ```
5. Processed data stored in `students` state
6. Loading state changes to `false`
7. Spinner disappears, table appears

#### Phase 3: Rendering
1. Filter buttons rendered (All, Present, Absent)
2. Toggle switch rendered (Show <75% attendance)
3. Table structure created with headers
4. For each student in `filteredStudents`:
   - Calculate if attendance is low (`< 75%`)
   - Calculate if student is selected
   - Determine background color:
     - Blue if selected
     - Red tint if low attendance
     - Green tint if good attendance
   - Render table row with:
     - Student name
     - Attendance percentage (colored)
     - Status badge (gradient pill)

#### Phase 4: User Interaction

**Scenario 1: Filter by Status**
1. User clicks "PRESENT" button
2. `setFilter("present")` updates state
3. Component re-renders
4. Filtering logic runs:
   ```javascript
   students.filter(student => student.status === "Present")
   ```
5. Table displays only present students

**Scenario 2: Toggle Low Attendance**
1. User clicks toggle switch
2. `setShowLowAttendance(!showLowAttendance)` updates state
3. Component re-renders
4. Additional filter applied:
   ```javascript
   filteredStudents.filter(s => s.attendance < 75)
   ```
5. Table shows only students with attendance below 75%
6. Works in combination with status filter

**Scenario 3: Select a Student**
1. User clicks on a table row
2. `setSelectedStudent(student.id)` updates state
3. Component re-renders
4. Selected row's background changes to blue (#dbeafe)
5. All other rows shown in normal colors

**Scenario 4: Hover Over Row**
1. Mouse enters row area
2. `onMouseEnter` event fires
3. If row is not selected:
   - Background color darkens slightly
   - Row scales to 101% (subtle zoom effect)
4. Mouse leaves row area
5. `onMouseLeave` event fires
6. Row returns to original state

#### Phase 5: Real-time Updates
- Every state change triggers re-render
- React efficiently updates only changed DOM elements
- Transitions and animations provide smooth UX
- Color coding provides instant visual feedback

---

## 🛠️ Technologies Used

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 19.2.0 | UI framework for component-based architecture |
| **Vite** | Latest | Fast build tool and development server |
| **Axios** | 1.13.5 | HTTP client for API requests |
| **Tailwind CSS** | 4.2.1 | Utility-first CSS framework |
| **ESLint** | 9.39.1 | Code linting and quality checks |

### API Used
- **JSONPlaceholder**: `https://jsonplaceholder.typicode.com/users`
  - Free fake API for testing and prototyping
  - Provides 10 user objects with realistic data

---

## 🎨 Design Decisions

### Color Palette
- **Teal-Cyan Gradient**: `#14b8a6` → `#06b6d4` (Filter bar)
- **Green Gradient**: `#10b981` → `#059669` (Present status)
- **Red Gradient**: `#ef4444` → `#dc2626` (Absent status)
- **Blue**: `#dbeafe` (Selected row)
- **Light Green**: `#f0fdf4` / `#dcfce7` (Good attendance rows)
- **Light Red**: `#fef2f2` / `#fee2e2` (Low attendance rows)

### UX Principles
1. **Immediate Feedback**: Hover effects and click responses
2. **Visual Hierarchy**: Clear separation between sections
3. **Color Coding**: Intuitive red (bad) and green (good) indicators
4. **Progressive Disclosure**: Filters refine data progressively
5. **Smooth Transitions**: All state changes animated (0.2s - 0.3s)

---

## 🔮 Future Enhancements

- [ ] Add search functionality to find specific students
- [ ] Export data to CSV/Excel
- [ ] Add sorting by name or attendance
- [ ] Implement pagination for large datasets
- [ ] Add edit functionality for attendance values
- [ ] Dark mode toggle
- [ ] Connect to real backend API
- [ ] Add authentication for teachers
- [ ] Multiple class/section management
- [ ] Attendance trend graphs

---

## 📝 License

This project is created for educational purposes as part of coursework.

---

## 👨‍💻 Developer

**Kartik Gupta**  
Roll No: 25BCS10035  
Email: kartik.25bcs10035@sst.scaler.com

---

## 🙏 Acknowledgments

- **Mrinal Bhattacharya** - Course Instructor
- **JSONPlaceholder** - Free API service
- **React Team** - Excellent documentation
- **Vite** - Blazing fast tooling
