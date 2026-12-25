const TOTAL = 20; // leaves allowed per employee
const USERS = { // demo accounts: username -> details
  asha: { password: "1234", name: "Asha", role: "employee" }, // employee 1
  ravi: { password: "1234", name: "Ravi", role: "employee" }, // employee 2
  admin: { password: "admin", name: "Admin", role: "admin" }  // approver
};

const $ = (id) => document.getElementById(id); // short way to find an element
const load = () => JSON.parse(localStorage.getItem("leaves") || "[]"); // read saved leaves, or an empty list
const save = (list) => localStorage.setItem("leaves", JSON.stringify(list)); // store the list as text
const countDays = (from, to) => (new Date(to) - new Date(from)) / 86400000 + 1; // milliseconds to days, counting both ends
const usedDays = (user, statuses) => load() // start with all leaves
  .filter((l) => l.user === user && statuses.includes(l.status)) // keep this user's leaves with these statuses
  .reduce((sum, l) => sum + l.days, 0); // add up their days
const balance = (user) => TOTAL - usedDays(user, ["Approved"]); // only approved leave reduces balance
const clean = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;"); // stops typed text running as HTML

const table = (headings, rows) => // builds the inside of a table
  "<tr>" + headings.map((h) => `<th>${h}</th>`).join("") + "</tr>" + // heading row
  (rows.map((r) => "<tr>" + r.map((c) => `<td>${c}</td>`).join("") + "</tr>").join("") // one row per record
  || `<tr><td colspan="${headings.length}">No leave requests yet</td></tr>`); // message if there are none

function render() { // redraws the screen from saved data
  const id = sessionStorage.getItem("user"); // who is logged in
  const user = USERS[id]; // their details
  $("loginForm").hidden = !!user; // hide login once logged in
  $("logout").hidden = !user; // show logout once logged in
  $("employee").hidden = !user || user.role !== "employee"; // employee screen only for employees
  $("admin").hidden = !user || user.role !== "admin"; // dashboard only for admin
  if (!user) return; // nothing more to draw
  const leaves = load(); // all requests

  if (user.role === "employee") { // employee view
    $("welcome").textContent = "Welcome, " + user.name; // greeting
    $("balance").textContent = `Balance: ${balance(id)} of ${TOTAL} days (pending: ${usedDays(id, ["Pending"])})`; // balance line
    $("history").innerHTML = table(["From", "To", "Days", "Reason", "Status"], // history columns
      leaves.filter((l) => l.user === id).map((l) => [l.from, l.to, l.days, clean(l.reason), l.status])); // only own leaves
  } else { // admin view
    $("stats").textContent = ["Pending", "Approved", "Rejected"] // each status
      .map((s) => `${s}: ${leaves.filter((l) => l.status === s).length}`).join(", "); // count each one
    $("balances").innerHTML = table(["Employee", "Used", "Left"], // balance columns
      Object.keys(USERS).filter((u) => USERS[u].role === "employee") // employees only
        .map((u) => [USERS[u].name, usedDays(u, ["Approved"]), balance(u)])); // their numbers
    $("requests").innerHTML = table(["Employee", "From", "To", "Days", "Reason", "Status / action"], // request columns
      leaves.map((l, i) => [USERS[l.user].name, l.from, l.to, l.days, clean(l.reason), // request details
        l.status !== "Pending" ? l.status : // decided requests show their status
        `<button data-i="${i}" data-s="Approved">Approve</button> <button data-i="${i}" data-s="Rejected">Reject</button>`])); // pending ones get buttons
  }
}

$("loginForm").onsubmit = (e) => { // when login is submitted
  e.preventDefault(); // stop page reload
  const id = $("user").value.trim().toLowerCase(); // tidy the username
  if (USERS[id]?.password !== $("pass").value) return alert("Wrong username or password"); // check password
  sessionStorage.setItem("user", id); // remember login for this tab
  e.target.reset(); // clear the form
  render(); // show the right screen
};

$("logout").onclick = () => { // when logout is clicked
  sessionStorage.removeItem("user"); // forget the user
  render(); // back to login
};

$("leaveForm").onsubmit = (e) => { // when a leave is applied
  e.preventDefault(); // stop page reload
  const user = sessionStorage.getItem("user"); // current user
  const from = $("from").value, to = $("to").value; // chosen dates
  const days = countDays(from, to); // length of leave
  const list = load(); // existing requests
  if (days < 1) return alert("End date must be on or after start date"); // date order check
  if (days > balance(user) - usedDays(user, ["Pending"])) return alert("Not enough leave balance"); // counts pending too
  if (list.some((l) => l.user === user && l.status !== "Rejected" && from <= l.to && to >= l.from)) // any date overlap?
    return alert("You already have leave on these dates"); // block duplicates
  list.push({ user, from, to, days, reason: $("reason").value.trim(), status: "Pending" }); // add new request
  save(list); // store it
  e.target.reset(); // clear the form
  render(); // update the screen
};

$("requests").onclick = (e) => { // one listener for all approve/reject buttons
  const { i, s } = e.target.dataset; // row number and new status from the button
  if (!s) return; // click was not on a button
  const list = load(); // existing requests
  list[i].status = s; // set Approved or Rejected
  save(list); // store it
  render(); // update the screen
};

render(); // draw the first screen when the page opens
