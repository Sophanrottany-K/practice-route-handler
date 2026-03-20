import prisma from "../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function GET(_,{params}){

    const{id} = await params;
    const studentById = await prisma.student.findUnique(
        {where:{id :+id}
    });

    return NextResponse.json({
        status: 200,
        message: "Student is fetching suncessfully !",
        payload: studentById
    });

}

export async function PUT(request,{params}){
    const body = await request.json();
    const{id} = await params;
    const updateStudent = await prisma.student.update({
        where:{ 
            id :+id
        },
           
        data:{
            name : body.name,
            gender : body.gender,
            email : body.email,
            class : body.class
        }
    });
    return NextResponse.json({
        status: 200,
        message: "Student updated suceccfully !",
        payload: updateStudent
    });

}

export async function DELETE(_,{params}){

    const{id} = await params;
    await prisma.student.delete({
        where:{
            id :+id
        }
    });

    return NextResponse.json({
        status: 200,
        message: "Student has been already deleted",
    });

}

