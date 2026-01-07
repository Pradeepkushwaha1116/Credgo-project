import { useEffect, useState } from "react";
import { FaSearch, FaPlus,  } from "react-icons/fa";
import CreateProject from "./CreateNewLoanProject";
// import { json } from "react-router-dom";

export default function LoanProject() {
    const [projects, setProjects] = useState(() =>{
        const saved =localStorage.getItem("projects");
        return saved ? JSON.parse(saved) :[
            {
                id : 1,
                name:"Angle One Qa",
                category:"Trade Mart",
                payout: 200,
                type:"Web",
                location:"PAN India",
                gaols:"Acc.Open",
                status:"Active",
                date:"18.02.2025, 12:26 AM"
            },
            {
                id: 2,
                name: "Upstock",
                category: "Trade Dmat",
                payout: 200,
                type: "App",
                location: "PAN India",
                goals: "Acc. Open",
                status: "Active",
                date: "18.02.2025, 12:26 AM",
            },
        ];
    });

    const [showForm, setShowForm] = useState(false);

      // Save projects to localStorage whenever updated

    useEffect(()=>{
        localStorage.setItem("projects",JSON.stringify(projects));
    }, [projects]);

      // HANDLE CREATE NEW PROJECT

    const handleCreateProject = (newProject) =>{
        const projectData={
            id: projects.length + 1,
            name: newProject.projectName,
            category: newProject.category,
            payout : 200,
            type: "Web",
            location: newProject.locations?.join(", "),
            goals: "Acc. Open",
            status: "Active",
            date: newProject.date,
        };  
        setProjects([...projects, projectData]);
        setShowForm(false);
    };

     // DELETE PROJECT

    //  const handleDelete = (id) =>{
    //     const  updated = projects.filter((p) => p.id !== id);
    //     setProjects(updated);
    //  };

    
    return(
         <div className="p-6 bg-[#e8ffe4] min-h-screen">
            {/* HEADER */}
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-semibold text-gray-700">Projects</h2>

                <button
                onClick={() =>setShowForm(true)}
                className="flex items-center gap-2 bg-green-600 text-white px-5 py-2 rounded-xl shadow hover:bg-green-700 transition"
                >
                <FaPlus /> Create New Project
                </button>
            </div>

            <p className="text-gray-600 -mt-4 mb-8">
                Track and manage your live and inactive marketing projects easily.
            </p>

            {/* STATS CARDS */}
            <div className="grid grid-cols-3 gap-6 mb-10">
                <div className="p-6 bg-white rounded-xl shadow border border-green-200">
                <h3 className="text-4xl text-orange-500 font-bold">450</h3>
                <p className="text-gray-600">Total Projects</p>
                </div>

                <div className="p-6 bg-white rounded-xl shadow border border-green-200">
                <h3 className="text-4xl text-green-600 font-bold">24</h3>
                <p className="text-gray-600">Active Projects</p>
                </div>

                <div className="p-6 bg-white rounded-xl shadow border border-green-200">
                <h3 className="text-4xl text-red-500 font-bold">45</h3>
                <p className="text-gray-600">Inactive Projects</p>
                </div>
            </div>

            {/* SEARCH BAR */}
            <div className="flex justify-end mb-4">
                <div className="flex items-center bg-white px-4 py-2 rounded-xl shadow border w-64">
                <FaSearch className="text-gray-500" />
                <input
                    type="text"
                    placeholder="Search here"
                    className="ml-2 outline-none text-gray-600 w-full"
                />
                </div>
            </div>

            {/* TABLE */}
            <div className="bg-white rounded-xl shadow-lg border border-green-200 overflow-hidden">
                <table className="w-full text-left">
                <thead className="bg-green-50 text-green-700">
                    <tr>
                    <th className="p-3">Sr. No.</th>
                    <th className="p-3">Project Name</th>
                    <th className="p-3">Project Category</th>
                    <th className="p-3">Payout</th>
                    <th className="p-3">Type</th>
                    <th className="p-3">Location</th>
                    <th className="p-3">Goals</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Date</th>
                    <th className="p-3">Action</th>
                    </tr>
                </thead>

                <tbody>
                    {projects.map((project, index) => (
                    <tr
                        key={project.id}
                        className={index % 2 === 0 ? "bg-green-50" : "bg-white"}
                    >
                        <td className="p-3">{project.id}</td>
                        <td className="p-3">{project.name}</td>
                        <td className="p-3">{project.category}</td>
                        <td className="p-3">{project.payout}</td>
                        <td className="p-3">{project.type}</td>
                        <td className="p-3">{project.location}</td>
                        <td className="p-3">{project.goals}</td>
                        <td className="p-3">
                        <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm">
                            {project.status}
                        </span>
                        </td>
                        <td className="p-3">{project.date}</td>
                        <td className="p-3">
                        <button className="bg-green-600 text-white px-4 py-1 rounded-full">
                            View
                        </button>

                             {/* DELETE BUTTON

                        <button 
                        onClick={() => handleDelete(project.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded-full flex items-center gap-1"
                        >
                        <FaTrash /> Delete
                        </button> */}
                        </td>
                    </tr>
                    ))}
                </tbody>
                </table>

                {/* PAGINATION */}
                <div className="flex justify-between items-center p-4 text-gray-700">
                    <span>Showing 1 to {projects.length} entries</span>

                    <div className="flex gap-2">
                        <button className="px-3 py-1 hover:text-green-700">Prev</button>
                        <button className="px-4 py-1 bg-green-500 text-white rounded-full shadow">
                        1
                        </button>
                        <button className="px-3 py-1 hover:text-green-700">Next</button>
                    </div>
                </div>
            </div>
            {/* CREATE PROJECT FORM POPUP */}
                {showForm && (
                    <CreateProject
                    onClose={()=>setShowForm(false)}
                    onSave={handleCreateProject}
                    />

         
                )}
            </div>
        );

}