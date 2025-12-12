
console.log("roll and name fetch hamad js working");

const form = document.getElementById("student-form");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const rollNumber = document.getElementById("roll-number").value;
  fetch('students.json')
    .then(response => response.json())
    .then(data => {
      const studentData = data;
      const matchingStudent = studentData.find((student) => student["name"] === name);


      if (matchingStudent) {
        fetch('https://sheetdb.io/api/v1/fdxu80n0x5q8y', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            data: [
              {
                Name: name,
                'rollNumber': rollNumber
              }
            ]
          })
        }).then(response => response.json())
          .then(data => console.log(data))
          .catch(error => console.error(error));

        form.reset();
      }

      else {

        // document.body.innerHTML = `<h2>Sorry ${name}</h2><p>We can't find result related to ${rollNumber}</p><p>Please put data correctly</p>`;

        fetch('https://sheetdb.io/api/v1/fdxu80n0x5q8y', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            data: [
              {
                Name: name,
                'rollNumber': rollNumber
              }
            ]
          })
        })

      }

      // these console statements are magically showing student putted name and roll on screee
      console.log(name);
      console.log(rollNumber);
    });
});


