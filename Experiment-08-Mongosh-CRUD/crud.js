const studentDB = db.getSiblingDB("studentDB");
const students = studentDB.students;

students.deleteMany({
  rollNo: { $in: ["CSE101", "CSE102", "CSE103", "CSE104", "CSE105"] }
});

const insertResult = students.insertMany([
  { rollNo: "CSE101", name: "Aarav", age: 19, branch: "CSE" },
  { rollNo: "CSE102", name: "Diya", age: 21, branch: "CSE" },
  { rollNo: "CSE103", name: "Kabir", age: 22, branch: "IT" },
  { rollNo: "CSE104", name: "Meera", age: 20, branch: "ELCE" },
  { rollNo: "CSE105", name: "Rohan", age: 23, branch: "IT" }
]);
print("After insertMany():");
printjson(insertResult);

print("All student records:");
printjson(students.find().toArray());

print("Students with age > 20:");
printjson(students.find({ age: { $gt: 20 } }).toArray());

const updateResult = students.updateOne(
  { rollNo: "CSE102" },
  { $set: { age: 22 } }
);
print("After updateOne():");
printjson(updateResult);

print("Updated document:");
printjson(students.findOne({ rollNo: "CSE102" }));

print("Student selected for deletion:");
printjson(students.findOne({ rollNo: "CSE104" }));

const deleteResult = students.deleteOne({ rollNo: "CSE104" });
print("After deleteOne():");
printjson(deleteResult);

print("Remaining student records:");
printjson(students.find().toArray());
