import prisma from "../src/lib/prisma";

const students = [
  { name: "Hor Vanlyda",gender:"F", email: "hor.vanlyda@example.com",class:"PP" },
  { name: "Puth Sovannary",gender:"F", email: "puth.sovannary@example.com",class:"PP" },
  { name: "Nam Vanna",gender:"M", email: "nam.vanna@example.com",class:"PP" },


];

const addStudent = async () => {
  for (const u of students) {
    await prisma.student.create({ data: u });
  }
};

addStudent()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
