import { useState } from "react";
import Pagination from "../../../common/Pagination";
export default function AppointmentList() {
  const patients = [
    { MR_No: "MR1001", Name: "John Doe", Age: 30, Contact: "(123) 456-7890", Speciality: "Cardiology", Doctor: "Dr. Smith", Date: "2024-07-15", Time: "10:00 AM" },
    { MR_No: "MR1001", Name: "John Doe", Age: 30, Contact: "(123) 456-7890", Speciality: "Cardiology", Doctor: "Dr. Smith", Date: "2024-07-15", Time: "10:00 AM" },
    { MR_No: "MR1002", Name: "Jane Smith", Age: 25, Contact: "(987) 654-3210", Speciality: "Neurology", Doctor: "Dr. Johnson", Date: "2024-07-16", Time: "11:30 AM" },
    { MR_No: "MR1003", Name: "Robert Brown", Age: 45, Contact: "(555) 123-4567", Speciality: "Oncology", Doctor: "Dr. Williams", Date: "2024-07-17", Time: "02:15 PM" },
    { MR_No: "MR1002", Name: "John Doe", Age: 30, Contact: "(123) 456-7890", Speciality: "Cardiology", Doctor: "Dr. Smith", Date: "2024-07-15", Time: "10:00 AM" },
  ];

  const [page, setPage] = useState(1);
  const perPage = 3;

  const startIndex = (page - 1) * perPage;
  const endIndex = startIndex + perPage;
  const paginatedPatients = patients.slice(startIndex, endIndex);

  return (
    <div className="absolute top-24 left-58 p-6" style={{ width: "calc(100% - 15rem)" }}>
      <div className="bg-white rounded-xl shadow-2xl">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">Oladoc Appointment List</h2>
          <div className="flex items-center gap-3">
            <select className="border rounded-md px-3 py-1 text-sm">
              <option>All Department</option>
              <option>Cardiology</option>
              <option>Neurology</option>
              <option>Oncology</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-gray-300 border-collapse table-fixed">
            <thead className="bg-[#000066] text-white">
              <tr>
                {["MR No", "Name", "Age", "Contact", "Speciality", "Doctor", "Date", "Time", "Actions"].map((header) => (
                  <th key={header} className="px-2 py-3 text-left border border-gray-300 w-37.5 min-w-30 truncate">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {paginatedPatients.map((patient, index) => (
                <tr key={`${patient.MR_No}-${index}`} className="hover:bg-gray-50">
                  {[patient.MR_No, patient.Name, patient.Age, patient.Contact, patient.Speciality, patient.Doctor, patient.Date, patient.Time].map((data, idx) => (
                    <td
                      key={idx}
                      className={`px-2 py-3 border border-gray-300 truncate overflow-hidden whitespace-nowrap ${idx === 7 ? "text-blue-600" : ""}`}
                      title={data}
                    >
                      {data}
                    </td>
                  ))}

                  <td className="px-2 py-3 border border-gray-300">
                    <div className="flex justify-center gap-2">
                      <button className="text-white bg-[#ff9e15] p-2 rounded-lg">Update</button>
                      <button className="text-white bg-red-600 p-2 rounded-lg">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Pagination total={patients.length} perPage={perPage} page={page} setPage={setPage} />
      </div>
    </div>
  );
}
