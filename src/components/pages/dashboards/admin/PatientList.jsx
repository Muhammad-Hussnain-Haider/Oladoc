import { useState } from "react";
import Pagination from "../../../common/Pagination";
export default function PatientList() {
  const patients = [
    {
      id: 1,
      title: "Mr",
      Name: "Howard",
      gender: "Female",
      dob: "12/05/1999",
      age: 24,
      maritalStatus: "Single",
      address: "Celina, Delaware 10299",
      nationality: "American",
      country: "USA",
      Province: "Delaware",
      district: "New Castle",
      occupation: "Teacher",
      email: "esther.howard@example.com",
      mobile: "(405) 555-0120",
      employeeID: "E1001",
      designation: "N/A",
      unit: "Unit A",
      roomNo: "101",
      roomType: "Single",
      doctorSpeciality: "Cardiology",
      amountToPay: "$500",
      specialNotes: "N/A",
    },
    {
      id: 2,
      title: "Mr",
      Name: "John",
      gender: "Male",
      dob: "10/01/1985",
      age: 38,
      maritalStatus: "Married",
      address: "New York, NY 10001",
      nationality: "American",
      country: "USA",
      Province: "NY",
      district: "Manhattan",
      occupation: "Engineer",
      email: "john.doe@example.com",
      mobile: "(123) 456-7890",
      employeeID: "E1002",
      designation: "N/A",
      unit: "Unit B",
      roomNo: "102",
      roomType: "Double",
      doctorSpeciality: "Neurology",
      amountToPay: "$700",
      specialNotes: "N/A",
    },
    {
      id: 3,
      title: "Ms",
      Name: "Alice",
      gender: "Female",
      dob: "05/15/1990",
      age: 33,
      maritalStatus: "Single",
      address: "Los Angeles, CA 90001",
      nationality: "American",
      country: "USA",
      Province: "California",
      district: "LA County",
      occupation: "Doctor",
      email: "alice.smith@example.com",
      mobile: "(987) 654-3210",
      employeeID: "E1003",
      designation: "N/A",
      unit: "Unit C",
      roomNo: "103",
      roomType: "Single",
      doctorSpeciality: "Oncology",
      amountToPay: "$800",
      specialNotes: "N/A",
    },
    {
      id: 4,
      title: "Mr",
      Name: "Robert",
      gender: "Male",
      dob: "08/20/1978",
      age: 45,
      maritalStatus: "Married",
      address: "Chicago, IL 60601",
      nationality: "American",
      country: "USA",
      Province: "Illinois",
      district: "Cook County",
      occupation: "Teacher",
      email: "robert.brown@example.com",
      mobile: "(555) 123-4567",
      employeeID: "E1004",
      designation: "N/A",
      unit: "Unit D",
      roomNo: "104",
      roomType: "Double",
      doctorSpeciality: "Cardiology",
      amountToPay: "$600",
      specialNotes: "N/A",
    },
    {
      id: 5,
      title: "Ms",
      Name: "Sophia",
      gender: "Female",
      dob: "03/12/1995",
      age: 28,
      maritalStatus: "Single",
      address: "Houston, TX 77001",
      nationality: "American",
      country: "USA",
      Province: "Texas",
      district: "Harris County",
      occupation: "Nurse",
      email: "sophia.lee@example.com",
      mobile: "(321) 654-0987",
      employeeID: "E1005",
      designation: "N/A",
      unit: "Unit E",
      roomNo: "105",
      roomType: "Single",
      doctorSpeciality: "Neurology",
      amountToPay: "$550",
      specialNotes: "N/A",
    },
  ];

  // Pagination state
  const [page, setPage] = useState(1);
  const perPage = 3; // show 3 patients per page

  const startIndex = (page - 1) * perPage;
  const endIndex = startIndex + perPage;
  const paginatedPatients = patients.slice(startIndex, endIndex);

  return (
    <div className="absolute top-24 left-58 p-6" style={{ width: "calc(100% - 15rem)" }}>
      <div className="bg-white rounded-xl shadow-2xl">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">Oladoc Patient List</h2>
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
                {[
                  "Title","Name","Gender","DOB","Age","Marital Status","Address","Nationality",
                  "Country","Province","District","Email","Mobile","Employee ID","Designation",
                  "Unit","Room No","Room Type","Doctor / Speciality","Amount to Pay","Special Notes","Actions",
                ].map((header) => (
                  <th
                    key={header}
                    className="px-2 py-3 text-left border border-gray-300 w-37.5 min-w-30 truncate"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {paginatedPatients.map((patient, index) => (
                <tr key={`${patient.id}-${index}`} className="hover:bg-gray-50">
                  {[
                    patient.title, patient.Name, patient.gender, patient.dob, patient.age,
                    patient.maritalStatus, patient.address, patient.nationality, patient.country,
                    patient.Province, patient.district, patient.email, patient.mobile,
                    patient.employeeID, patient.designation, patient.unit, patient.roomNo,
                    patient.roomType, patient.doctorSpeciality, patient.amountToPay, patient.specialNotes
                  ].map((data, idx) => (
                    <td
                      key={idx}
                      className="px-2 py-3 border border-gray-300 truncate overflow-hidden whitespace-nowrap"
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

        {/* Pagination */}
        <Pagination total={patients.length} perPage={perPage} page={page} setPage={setPage} />
      </div>
    </div>
  );
}
