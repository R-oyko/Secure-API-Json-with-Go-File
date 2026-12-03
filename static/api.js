document.addEventListener("DOMContentLoaded", () => {
  // The token the server gave this session. Every write must send it back.
  const meta = document.querySelector('meta[name="csrf-token"]');
  const csrf = meta ? meta.content : "";

  // One helper for every API call.
  async function api(method, url, body) {
    const res = await fetch(url, {
      method: method,
      headers: { "Content-Type": "application/json", "X-CSRF-Token": csrf },
      body: body ? JSON.stringify(body) : undefined,
    });
    const data = res.status === 204 ? null : await res.json();
    if (!res.ok) throw new Error(res.status + " " + data.error);
    return data;
  }

  function show(text, ok) {
    const box = document.getElementById("message");
    box.textContent = text; // textContent, never innerHTML
    box.className = "alert " + (ok ? "alert-success" : "alert-danger");
  }

  function cell(tr, text) {
    const td = document.createElement("td");
    td.textContent = text; // safe even if the name contains <script>
    tr.appendChild(td);
  }

  async function loadStudents() {
    const students = await api("GET", "/api/students");
    const tbody = document.getElementById("rows");
    tbody.replaceChildren();
    for (const s of students) {
      const tr = document.createElement("tr");
      cell(tr, s.id);
      cell(tr, s.nim);
      cell(tr, s.name);
      cell(tr, s.major);
      const td = document.createElement("td");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-danger btn-sm";
      btn.textContent = "DELETE";
      btn.addEventListener("click", () => removeStudent(s.id));
      td.appendChild(btn);
      tr.appendChild(td);
      tbody.appendChild(tr);
    }
  }

  async function removeStudent(id) {
    try {
      await api("DELETE", "/api/students/" + id);
      show("Deleted student " + id + " (204 No Content).", true);
      loadStudents();
    } catch (e) {
      show(e.message, false);
    }
  }

  async function loadMajors() {
    const majors = await api("GET", "/api/majors");
    const select = document.getElementById("major");
    for (const m of majors) {
      select.add(new Option(m.name, m.id));
    }
  }

  const addForm = document.getElementById("addForm");
  if (addForm) {
    addForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        const created = await api("POST", "/api/students", {
          nim: document.getElementById("nim").value,
          name: document.getElementById("name").value,
          major_id: Number(document.getElementById("major").value),
        });
        show("Created student " + created.id + " (201 Created).", true);
        e.target.reset();
        loadStudents();
      } catch (err) {
        show(err.message, false);
      }
    });
  }

  loadMajors();
  loadStudents();
});
