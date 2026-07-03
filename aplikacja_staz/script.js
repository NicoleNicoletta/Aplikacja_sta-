
function generateCalendar() {
  const calendar = document.getElementById("calendar");
  const date = new Date();
  const year = date.getFullYear();
  const month = date.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  let html = "<table><tr>";
  const days = ["Pn","Wt","Śr","Cz","Pt","So","Nd"];
  days.forEach(d => html += "<th>"+d+"</th>");
  html += "</tr><tr>";

  for (let i = 1; i < firstDay; i++) html += "<td></td>";

  for (let d = 1; d <= daysInMonth; d++) {
    html += `<td onclick="addEvent(${d})">${d}</td>`;
    if ((d + firstDay - 1) % 7 === 0) html += "</tr><tr>";
  }

  html += "</tr></table>";
  calendar.innerHTML = html;
}

function addEvent(day) {
  const event = prompt("Dodaj wydarzenie (lub zostaw puste, aby usunąć):");
  if (event === "") alert("Wydarzenie usunięte");
  else if (event) alert("Dodano: " + event);
}

generateCalendar();