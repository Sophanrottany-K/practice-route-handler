import prisma from "../../../lib/prisma";
import { NextResponse } from "next/server";

// Get All students
export async function GET(){
    const studentData = await prisma.student.findMany();
    console.log("students",studentData);
    // const student = await res.json();

    return NextResponse.json({
        status: 200,
        message: "Get all student sucessfully !",
        payload: studentData
    });
}


// Search student By id

// export async function GET(request) {
//   const { searchParams } = new URL(request.url);
//   const name = searchParams.get("name");

//   const seachStudents = await prisma.student.findMany({
//     where: {
//       name: {
//         contains: name ,
//         mode: "insensitive",
//       },
//     },
//   });
//   return NextResponse.json({
//     status: 200,
//     message: "Search students success",
//     payload: seachStudents,
//   });
// }



// Post student
export async function POST(request){
const body = await request.json();

const postStudent = await prisma.student.create({
  data: {
    name : body.name,
    gender : body.gender,
    email : body.email,
    class : body.class
  }
});
return NextResponse.json({
    status: 201,
    message: "Student Created succedully !",
    payload: postStudent
});

}
