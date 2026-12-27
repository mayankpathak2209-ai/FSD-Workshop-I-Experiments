const studentDB = db.getSiblingDB("studentDB");

if (!studentDB.getCollectionNames().includes("students")) {
  const createResult = studentDB.createCollection("students");
  printjson(createResult);
}

if (!studentDB.students.findOne({ rollNo: "CSE001" })) {
  const insertResult = studentDB.students.insertOne({
    rollNo: "CSE001",
    name: "Aarav Sharma",
    age: 20,
    branch: "CSE"
  });
  printjson(insertResult);
}

print("Databases:");
printjson(db.adminCommand({ listDatabases: 1 }).databases.map((d) => d.name));

print("Collections in studentDB:");
printjson(studentDB.getCollectionNames());

print("Documents in studentDB.students:");
printjson(studentDB.students.find().toArray());
