const http = require("http");

const PORT = 3000;

let students = [
  { id: 1, name: "Aarav", age: 20 }
];

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      if (!body.trim()) {
        reject(new Error("Empty body"));
        return;
      }
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, `http://${req.headers.host || "localhost"}`);

  if (req.method === "GET" && pathname === "/students") {
    return sendJson(res, 200, students);
  }

  if (req.method === "POST" && pathname === "/students") {
    let data;
    try {
      data = await parseJsonBody(req);
    } catch {
      return sendJson(res, 400, { error: "Invalid JSON body" });
    }

    if (typeof data.name !== "string" || !data.name.trim() || typeof data.age !== "number" || Number.isNaN(data.age)) {
      return sendJson(res, 400, { error: "Valid name and numeric age are required" });
    }

    const newStudent = {
      id: Date.now(),
      name: data.name.trim(),
      age: data.age
    };
    students.push(newStudent);
    return sendJson(res, 201, newStudent);
  }

  const idMatch = pathname.match(/^\/students\/([^/]+)$/);

  if (idMatch && req.method === "PUT") {
    const id = Number(idMatch[1]);
    if (!Number.isInteger(id)) {
      return sendJson(res, 400, { error: "Invalid student ID" });
    }

    let data;
    try {
      data = await parseJsonBody(req);
    } catch {
      return sendJson(res, 400, { error: "Invalid JSON body" });
    }

    const hasName = data.name !== undefined;
    const hasAge = data.age !== undefined;
    if (!hasName && !hasAge) {
      return sendJson(res, 400, { error: "Provide name or age to update" });
    }
    if (hasName && (typeof data.name !== "string" || !data.name.trim())) {
      return sendJson(res, 400, { error: "Invalid name" });
    }
    if (hasAge && (typeof data.age !== "number" || Number.isNaN(data.age))) {
      return sendJson(res, 400, { error: "Invalid age" });
    }

    const student = students.find((s) => s.id === id);
    if (!student) {
      return sendJson(res, 404, { error: "Student not found" });
    }

    if (hasName) student.name = data.name.trim();
    if (hasAge) student.age = data.age;

    return sendJson(res, 200, student);
  }

  if (idMatch && req.method === "DELETE") {
    const id = Number(idMatch[1]);
    if (!Number.isInteger(id)) {
      return sendJson(res, 400, { error: "Invalid student ID" });
    }

    const index = students.findIndex((s) => s.id === id);
    if (index === -1) {
      return sendJson(res, 404, { error: "Student not found" });
    }

    students.splice(index, 1);
    return sendJson(res, 200, { message: "Student deleted" });
  }

  return sendJson(res, 404, { error: "Route not found" });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
