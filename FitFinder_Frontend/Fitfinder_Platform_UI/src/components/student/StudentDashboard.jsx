import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { fetchCandidateDashboardAPI } from '../../services/DashboardService'
import PersonalInfo from "./profile/personalInfo.jsx"

const StudentDashboard = () => {

    const [apiData, setApiData] = useState('')
    const navigate = useNavigate()

    useEffect(() => {

        fetchCandidateDashboardAPI().then((response) => {

            console.log('Dashboard data:', response.data)
            setApiData(response.data)

            navigate(`/student/dashboard/${response.data.id}`)

        }).catch((error) => {
            console.error('Error fetching dashboard data:', error)
        })

    }, [])


    return (
        <div>
        <h1 className='text-center'>Hello {apiData.name} </h1>
            <ul className='text-center'>
                <li>Email: {apiData.email}</li>
                <li>Phone: {apiData.phone}</li>
                <li>Role: {apiData.role}</li>
                <li>User ID: {apiData.id}</li>
            </ul>
       


    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      {/* Outer device frame */}
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div className="h-8 w-8 rounded-md bg-blue-600" />
          <button className="space-y-1">
            <span className="block h-0.5 w-6 bg-slate-700" />
            <span className="block h-0.5 w-6 bg-slate-700" />
            <span className="block h-0.5 w-6 bg-slate-700" />
          </button>
        </div>

        {/* Main content */}
        <div className="px-4 sm:px-10 py-6 sm:py-10">
          <h1 className="text-center text-xl sm:text-2xl font-semibold text-slate-800 mb-6">
            Online Assessment Portal
          </h1>

          <div className="bg-slate-50 rounded-2xl shadow-sm border border-slate-200 max-w-xl mx-auto p-5 sm:p-7">
            {/* Header row */}
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base sm:text-lg font-semibold text-slate-800">
                Candidate Details
              </h2>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500">Profile</span>
                <div className="h-8 w-8 rounded-full bg-slate-300" />
              </div>
            </div>

            {/* Details grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 text-xs sm:text-sm text-slate-700 mb-6">
              <p><span className="font-medium">Name:</span>{apiData.name} </p>
              <p><span className="font-medium">Role Applied:</span>{apiData.role}</p>
              <p><span className="font-medium">Candidate Email:</span> {apiData.email}</p>
              <p><span className="font-medium">Duration:</span> 60 minutes</p>
              <p><span className="font-medium">Test:</span> Technical Aptitude &amp; Programming</p>
              <p><span className="font-medium">Total Questions:</span> 40</p>
            </div>

            {/* Button */}
            <div className="flex justify-center mb-3">
              <button 
              onClick={()=> navigate("/quiz")}
              className="w-full sm:w-auto px-8 py-2.5 rounded-full bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition">
                Begin Your Test
              </button>
            </div>

            <p className="text-[11px] sm:text-xs text-center text-slate-500">
              Please read all instructions carefully before starting.
            </p>
          </div>
        </div>
      </div>
    </div> 

    <PersonalInfo />
     </div>
  
    )
}

export default StudentDashboard;