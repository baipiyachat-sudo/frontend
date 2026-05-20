import React from 'react'

function Subject(){

    const subjects = [

        {
            subj_ID:"306-13-04",
            subj_nameTH:"ภาษา PHP เบื้องต้น",
            subj_nameENG:"Basic PHP",
            credit:"3(2-2-5)"
        },

        {
            subj_ID:"309-01-311",
            subj_nameTH:"เครือข่ายเบื้องต้น",
            subj_nameENG:"Basic Network",
            credit:"3(2-2-4)"
        }

    ]

    return(

        <div className="container mt-4">

            {/* TITLE */}
            <div
            className="text-white p-3 mb-3"
            style={{
                background:"#333",
                borderRadius:"5px",
                fontWeight:"bold"
            }}
            >
                รายวิชาที่เปิดสอน
            </div>

            {/* BUTTON */}
            <button
            className="btn text-white mb-3"
            style={{
                background:"#ff6633"
            }}
            >
                เพิ่มรายวิชา
            </button>

            {/* TABLE */}
            <table className="table table-bordered">

                <thead>

                    <tr>

                        <th>รหัสวิชา</th>
                        <th>ชื่อวิชา</th>
                        <th>หน่วยกิต</th>
                        <th>แก้ไข</th>

                    </tr>

                </thead>

                <tbody>

                    {
                        subjects.map((item,index)=>(

                            <tr key={index}>

                                <td>
                                    {item.subj_ID}
                                </td>

                                <td>

                                    {item.subj_nameTH}

                                    <br />

                                    {item.subj_nameENG}

                                </td>

                                <td>
                                    {item.credit}
                                </td>

                                <td>

                                    <button
                                    className="btn btn-info btn-sm me-2"
                                    >
                                        ✏️
                                    </button>

                                    <button
                                    className="btn btn-danger btn-sm"
                                    >
                                        🗑️
                                    </button>

                                </td>

                            </tr>

                        ))
                    }

                </tbody>

            </table>

        </div>

    )

}

export default Subject