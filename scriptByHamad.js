// Load JSON data
fetch('students.json')
  .then(response => response.json())
  .then(data => {
    // Function to display student result
    function displayResult(name) {
      const student = data.find(student => student.name === name);
      if (student) {


        // new for subject_reAppear 
        document.getElementById("MainContent_remarkss").innerText = student.marks_remarks;

        // new for resultHtml_remarks
        document.getElementById("MainContent_subreapps").innerText = student.subject_reAppear;


        const table1Html = `<tbody>${Object.keys(student.persnonalInfo).map(subject => `<tr> <td class="auto-style1"
                                style="border: 1px solid green; background-color: darkseagreen; font-weight: bold;">${subject}</td> <td  style="border: 1px solid green; background-color: snow; font-weight: bold; ">&nbsp;<span id="MainContent_Rslt_Table_by_Hamad_${subject}">${student.persnonalInfo[subject]}</span></td> </tr>`).join('')}</tbody>`;
        document.getElementById("table1-hamad").innerHTML = table1Html;


        const form = document.getElementById("student-form");
        form.addEventListener("submit", (event) => {
          event.preventDefault();
          const name = document.getElementById("name").value;
          const rollNumber = document.getElementById("roll-number").value;


          fetch('students.json')
            .then(response => response.json())
            .then(data => {

              const cell2 = document.getElementById("table1-hamad").querySelector('tr').cells[1];
              cell2.innerHTML = rollNumber

              console.log();
            });
        });

        const table2HeadHtml = `<tr style="background-color: darkseagreen; font-weight: bold; text-align: center;" >${Object.keys(student.table2head).map(subject => `<th style = "border: 1px solid green;" >${student.table2head[subject]}</th>`).join('')}</tr>`;
        document.getElementById("thead-hamad").innerHTML = table2HeadHtml;

        const subject1Html = `${Object.keys(student.subject1).map(subject => `<td>${student.subject1[subject]}</td>`).join('')}`;
        document.getElementById("tr-target-hamad-1").innerHTML = subject1Html;



        const subjcet2Html = `${Object.keys(student.subject2).map(subject => `<td>${student.subject2[subject]}</td>`).join('')}`;
        document.getElementById("tr-target-hamad-2").innerHTML = subjcet2Html;



        const subjcet3Html = `${Object.keys(student.subject3).map(subject => `<td>${student.subject3[subject]}</td>`).join('')}`;
        document.getElementById("tr-target-hamad-3").innerHTML = subjcet3Html;




        const subjcet4Html = `${Object.keys(student.subject4).map(subject => `<td>${student.subject4[subject]}</td>`).join('')}`;
        document.getElementById("tr-target-hamad-4").innerHTML = subjcet4Html;



        const subjcet5Html = `${Object.keys(student.subject5).map(subject => `<td>${student.subject5[subject]}</td>`).join('')}`;
        document.getElementById("tr-target-hamad-5").innerHTML = subjcet5Html;





        const subjcet6Html = `${Object.keys(student.subject6).map(subject => `<td>${student.subject6[subject]}</td>`).join('')}`;
        document.getElementById("tr-target-hamad-6").innerHTML = subjcet6Html



        const subjcet7Html = `${Object.keys(student.subject7).map(subject => `<td>${student.subject7[subject]}</td>`).join('')}`;
        document.getElementById("tr-target-hamad-7").innerHTML = subjcet7Html;




        const subjcet8Html = `${Object.keys(student.subject8).map(subject => `<td>${student.subject8[subject]}</td>`).join('')}`;
        document.getElementById("tr-target-hamad-8").innerHTML = subjcet8Html;





        const subjcet9Html = `${Object.keys(student.subject9).map(subject => `<td>${student.subject9[subject]}</td>`).join('')}`;
        document.getElementById("tr-target-hamad-9").innerHTML = subjcet9Html;






        const resultHtml_overall = `<td colspan="2" ><b>Overall Result</b></td>${Object.keys(student.marks_over).map(subject => `<td><span style="font-weight:bold;" >${student.marks_over[subject]}</span></td>`).join('')}`;
        document.getElementById("tr-overall-hamad").innerHTML = resultHtml_overall;




        // old for subject_reAppear 

        //         const resultHtml_subject_reAppear = `<td colspan="1" class="auto-style1"
        // style="width: 10%; border: 1px solid green; background-color: darkseagreen; font-weight: bold;">
        // Subjects<br>
        // Re-appearing</td>${Object.keys(student.subject_reAppear).map(subject => `<td colspan="5" style="border: 1px solid green; background-color: snow;" ><span id="MainContent_subreapps" style="font-weight:bold;" >${student.subject_reAppear[subject]}</span></td>`).join('')}`;
        //                         document.getElementById("tr-subjects-re").innerHTML = resultHtml_subject_reAppear;



        // old for resultHtml_remarks

        //       const resultHtml_remarks = `<td colspan="1" class="auto-style1"
        // style="width: 10%; border: 1px solid green; background-color: darkseagreen; font-weight: bold;">
        // Remarks</td>${Object.keys(student.marks_remarks).map(remarks => `<td colspan="5" style="border: 1px solid green; background-color: snow;" ><span  id="MainContent_remarkss" style="font-weight:bold;" >${student.marks_remarks[remarks]}</span></td>`).join('')}`;
        //                  document.getElementById("tr-remarks").innerHTML = resultHtml_remarks;


        const resultHtml_note_hamad = `<td colspan="7" style="border: 1px solid green ;"><b> Note: This is NOT an Official Detailed Marks Certificate <br> Students can apply for Rechecking/Review within ten (10) days of declaration of the result, on the prescribed form, available at www.uhs.edu.pk (Downloads)</b></td>`;
        document.getElementById("tr_note_hamad").innerHTML = resultHtml_note_hamad;
      } else {
        // document.getElementById('container body-content-hamad1').innerHTML = 'Student not found';
        // document.getElementById('container body-content-hamad2').innerHTML = 'Student not found';



        // document.getElementById('container body-content-hamad2').innerHTML = '<a id="MainContent_LinkButton1"href="">Go Back</a> <div style="background-color: #a8f2a7;height: 30vh;border-radius: 200px;display: flex;align-items: center;text-align: center;justify-content: center; font-size: 24px; background-image: linear-gradient(0deg, rgb(66 185 217) 0%, #2642c0 15%, rgb(231 15 234) 100%);background-color: #a8f2a7; color: #00ff9b ;"><b> MASHA-ALLAH</b><div style=" animation: blink 1s infinite;"> <style> @keyframes blink {0%{opacity: 1;} 50%{opacity: 0;} 100%{opacity: 1;} } </style>  <i>....Rule Number vi bhul gy hur</i></div></div>';


              document.getElementById('container body-content-hamad2').innerHTML = '<a id="MainContent_LinkButton1" href="">Go Back</a><div style="display: flex;align-items: center;text-align: center;justify-content: center; font-size: 14px;" ><b>Student not found</b><div style=" animation: blink 1s infinite;"><style>@keyframes blink {0% {opacity: 1;}50% {opacity: 0;}100% {opacity: 1;}}</style> <i>....Kindly Capitalize first letter of your first and last name</i></div></div>';

      }
    };

    // Get roll number from input field and display result
    document.getElementById('search-btn').addEventListener('click', () => {
      const rollNumber = document.getElementById('name').value;

      document.getElementById('hamad-result-search-div').style.display = 'none';
      document.getElementById('container body-content-hamad1').style.display = 'block';
      document.getElementById('container body-content-hamad2').style.display = 'block';

      displayResult(rollNumber);
    });
  })
  .catch(error => console.error(error));

// for back button
document.getElementById('MainContent_LinkButton1').addEventListener(
  'click', () => {
    document.getElementById('hamad-result-search-div').style.display = 'block';
    document.getElementById('container body-content-hamad1').style.display = 'none';
    document.getElementById('container body-content-hamad2').style.display = 'none';
  }
);
