const record = document.getElementById("record")
const recordWrap = document.getElementById("record-student-data")
const reportWrap = document.getElementById("display-student-report-card")
const recordsTab = document.getElementById("records-tab")
const reportsTab = document.getElementById("reports-tab")
const clear = document.getElementById("clear-btn")
const searchInput = document.getElementById("search-input")
const reportBorder = document.getElementById("report-border")
const generate = document.getElementById("generate-report")
const closeGeneratedOutput = document.getElementById("close")

//Assisted Listener For Restricting Inputs
document.addEventListener("input", () => {
  // Find all inputs with the target classes (including later added classes)
  const scoreInputs = document.querySelectorAll(".input, .input-update") 
  scoreInputs.forEach(input => {
    if (input.classList.contains('skip')) {
        return; // Stops execution for this item only; moves to next item
    }
    // 1. Attach the HTML min/max attributes dynamically
    if(!input.classList.contains('set-age')){
      input.setAttribute("min", "0");
      input.setAttribute("max", "100");
    }

    if(input.classList.contains('set-age')){
      input.setAttribute("min", "1");
      input.setAttribute("max", "200");
    }
    // 2. Block 'e', 'E', '+', and '-' keys
    input.addEventListener("keydown", (event) => {
      if (["e", "E", "+", "-"].includes(event.key)) {
        event.preventDefault();
      }
    });
    // 3. Enforce the 0-100 range on input/paste
    input.addEventListener("input", () => {
      let value = parseInt(input.value);
      
    if(!input.classList.contains('set-age')){
      if (value > 100) input.value = 100;
      if (value <= 0) input.value = 0;
    }

    if(input.classList.contains('set-age')){
      if (value > 200) input.value = 200;
      if (value < 1) input.value = 1;
    }

    });
  });
});
//Assisted Listener For Restricting Inputs

//Records A Row After It Has Been Inputted
function recordStudentData (e){
e.preventDefault()
const studentData = Array.from(document.querySelectorAll(".input"))
const recordNumber = recordWrap.querySelectorAll('.record').length + 1;
const targetRecordLocation = document.querySelector(`.update-records`);
for (let i = 1; i < studentData.length; i++) {
if(studentData[i].value[0] == 0 && studentData[i].value.length > 1){
  studentData[i].value = studentData[i].value.slice(1)
}}
const HTMLString = `<tr class = "record record-${recordNumber}">
                    <td>${recordNumber}</td>
                    <td class = "records-info">${studentData[0].value}</td>
                    <td class = "records-info">${studentData[1].value}</td>
                    <td class = "records-info">${studentData[2].value}</td>
                    <td class = "records-info">${studentData[3].value}</td>
                    <td class = "records-info">${studentData[4].value}</td>
                    <td class = "records-info">${studentData[5].value}</td>
                    <td class = "records-info">${studentData[6].value}</td>
                    <td class = "records-info">${Number(studentData[2].value) + Number(studentData[3].value) + Number(studentData[4].value) + Number(studentData[5].value) + Number(studentData[6].value)}</td>
                    <td>${(Number(studentData[2].value) + Number(studentData[3].value) + Number(studentData[4].value) + Number(studentData[5].value) + Number(studentData[6].value))/5}</td>
                    <td><button type="button" onclick="updateStudentData(event)" id="update-${recordNumber}" data-index = "${recordNumber}" class="updateRecords record-button">Update</button></td>
                </tr>`;
targetRecordLocation.insertAdjacentHTML('beforebegin', HTMLString);
  let options;
  let placeholder = document.getElementById("placeholder")
  const optionsLocation = document.querySelector("#placeholder")
  if (recordNumber == 1){
    placeholder.hidden = true
    options = `<option class = "opt-${recordNumber}" data-index = "${recordNumber}" selected>${studentData[0].value}</option>`
  }else{
    placeholder.hidden = true
    options = `<option class = "opt-${recordNumber}" data-index = "${recordNumber}">${studentData[0].value}</option>`
  }
optionsLocation.insertAdjacentHTML('beforebegin', options);

studentData[0].value = ""
studentData[1].value = ""
studentData[2].value = "0"
studentData[3].value = "0"
studentData[4].value = "0"
studentData[5].value = "0"
studentData[6].value = "0"
}
//Records A Row After It Has Been Inputted

//Converting A Row To An Editable Format
function updateStudentData(e){
    e.preventDefault();
    e.stopPropagation()
    const clickedUpdateBtn = e.target;
    const clickedUpdateBtnIndex = clickedUpdateBtn.dataset.index;
    
    // 3. Target the specific row belonging to this index
    const targetRow = document.querySelector(`.record-${clickedUpdateBtnIndex}`);
    const studentData = Array.from(targetRow.querySelectorAll(".records-info"))
    targetRow.innerHTML = `
                    <td>${clickedUpdateBtnIndex}</td>
                    <td><input type="name" maxlength="100" id="student-name" class="skip input-update" required value = "${studentData[0].textContent}"></td>
                    <td><input type="number" min = "1" id="age" class="set-age input-update" required value = "${studentData[1].textContent}"></td>
                    <td><input type="number" min = "1" id="english" class="input-update" value="${studentData[2].textContent}"></td>
                    <td><input type="number" min = "1" id="maths" class="input-update" value="${studentData[3].textContent}"></td>
                    <td><input type="number" min = "1" id="physics" class="input-update" value="${studentData[4].textContent}"></td>
                    <td><input type="number" min = "1" id="chemistry" class="input-update" value="${studentData[5].textContent}"></td>
                    <td><input type="number" min = "1" id="biology" class="input-update" value="${studentData[6].textContent}"></td>
                    <td>${Number(studentData[2].textContent) + Number(studentData[3].textContent) + Number(studentData[4].textContent) + Number(studentData[5].textContent) + Number(studentData[6].textContent)}</td>
                    <td>${(Number(studentData[2].textContent) + Number(studentData[3].textContent) + Number(studentData[4].textContent) + Number(studentData[5].textContent) + Number(studentData[6].textContent))/5}</td>
                    <td><button type="button" onclick="saveUpdate(event)" id="save-${clickedUpdateBtnIndex}" data-index = "${clickedUpdateBtnIndex}" class="updateRecords record-button">Save</button></td>`

}
//Converting A Row To An Editable Format

//Saving A Row After It Has Been Updated
function saveUpdate(e){
    e.preventDefault();
    e.stopPropagation()
    const clickedUpdateBtn = e.target;
    const clickedUpdateBtnIndex = clickedUpdateBtn.dataset.index;
    
    // 3. Target the specific row belonging to this index
const targetRecordLocation = document.querySelector(`.record-${clickedUpdateBtnIndex}`);
const studentData = Array.from(targetRecordLocation.querySelectorAll(".input-update"))
for (let i = 1; i < studentData.length; i++) {
if(studentData[i].value[0] == 0 && studentData[i].value.length > 1){
  studentData[i].value = studentData[i].value.slice(1)
}}
const HTMLString = `<tr class = "record record-${clickedUpdateBtnIndex}">
                    <td>${clickedUpdateBtnIndex}</td>
                    <td class = "records-info">${studentData[0].value}</td>
                    <td class = "records-info">${studentData[1].value}</td>
                    <td class = "records-info">${studentData[2].value}</td>
                    <td class = "records-info">${studentData[3].value}</td>
                    <td class = "records-info">${studentData[4].value}</td>
                    <td class = "records-info">${studentData[5].value}</td>
                    <td class = "records-info">${studentData[6].value}</td>
                    <td class = "records-info">${Number(studentData[2].value) + Number(studentData[3].value) + Number(studentData[4].value) + Number(studentData[5].value) + Number(studentData[6].value)}</td>
                    <td>${(Number(studentData[2].value) + Number(studentData[3].value) + Number(studentData[4].value) + Number(studentData[5].value) + Number(studentData[6].value))/5}</td>
                    <td><button type="button" onclick="updateStudentData(event)" id="update-${clickedUpdateBtnIndex}" data-index = "${clickedUpdateBtnIndex}" class="updateRecords record-button">Update</button></td>
                </tr>`;
targetRecordLocation.outerHTML = HTMLString;
  let options;
  let placeholder = document.getElementById("placeholder")
  const optionsLocation = document.querySelector(`.opt-${clickedUpdateBtnIndex}`)
  if (clickedUpdateBtnIndex == 1){
    placeholder.hidden = true
    options = `<option class = "opt-${clickedUpdateBtnIndex}" data-index = "${clickedUpdateBtnIndex}" selected>${studentData[0].value}</option>`
  }else{
    placeholder.hidden = true
    options = `<option class = "opt-${clickedUpdateBtnIndex}" data-index = "${clickedUpdateBtnIndex}">${studentData[0].value}</option>`
  }
optionsLocation.outerHTML = options
}
//Saving A Row After It Has Been Updated

//Deleting The Last Row
function deleteStudentData(e){
  e.preventDefault()
const recordNumber = recordWrap.querySelectorAll('.record').length;
if (recordNumber === 0) return;
const targetDeleteLocation = document.querySelector(`.record-${recordNumber}`);
targetDeleteLocation.outerHTML = ""; 

  let placeholder = document.getElementById("placeholder")
  const optionsLocation = document.querySelector(`.opt-${recordNumber}`);  
    if (optionsLocation) {
        optionsLocation.outerHTML = ""; // Safely removes the option tag
    }
    // 4. Manage placeholder visibility based on the remaining count
    if (recordNumber <= 1) {
        if (placeholder) placeholder.hidden = false;
    } else {
        if (placeholder) placeholder.hidden = true;
    }

}
//Deleting The Last Row

//Searching For A Student In The Records
function searchStudentData(e){
  e.preventDefault()
  const searchInput = document.getElementById("search-input")
  const searchValue = searchInput.value.toLowerCase();

  const studentNamesSelector = document.querySelector("#student-names")
  const studentNames = Array.from(studentNamesSelector.options)
  studentNames.forEach(option => { 
  const optionIndex = option.dataset.index
  if (option.classList.contains('placeholder')) {
        return; // Stops execution for this item only; moves to next item
    }
    const targetRow = document.querySelector(`.record-${optionIndex}`);
    const studentData = Array.from(targetRow.querySelectorAll(".records-info"))
    let filterValue = studentData[0].textContent.toLowerCase()
    if (filterValue.includes(searchValue)) {
      targetRow.hidden = false;
      option.hidden = false;
    } else {
      targetRow.hidden = true;
      option.hidden = true;
    }
  })
  studentNames.forEach(option => { if(option.hidden == true && option.classList.contains('placeholder') == false){
    option.selected = false
  }
})
const firstVisibleOption = studentNames.find(option => option.hidden == false && option.classList.contains('placeholder') == false)
let placeholder = document.getElementById("placeholder")
if(firstVisibleOption){
  firstVisibleOption.selected = true
  placeholder.hidden = true
} else{
  placeholder.hidden = false
  placeholder.selected = true
}}
  //Searching For A Student In The Records

//Generating A Students Report Card With The Recorded Info
function generateReport(e){
e.preventDefault()
const forClosing = document.getElementById("for-closing")
if (forClosing){
  forClosing.outerHTML = ""
}
  const studentNames = document.querySelector("#student-names")
  const selectedOption = studentNames.options[studentNames.selectedIndex]
  const currIndex = selectedOption.dataset.index
  if (selectedOption.classList.contains('placeholder')) {
        return; // Stops execution for this item only; moves to next item
    }
    const targetRow = document.querySelector(`.record-${currIndex}`);
  if(targetRow.querySelector(`#save-${currIndex}`)){
    reportBorder.insertAdjacentHTML('beforeend', "<div id = 'for-closing'><p id = 'save-warning'>Please save the changes made to this record before generating a report.</p></div>");
    return; // Stops execution for this item only; moves to next item
  }
    const studentData = Array.from(targetRow.querySelectorAll(".records-info"))
    const gradedScores = []
    const studentDataInfoArr = []
    for (let i=2; i < studentData.length-1; i++){
      studentDataInfoArr.push(studentData[i].textContent)
  if (studentData[i].textContent == 100) {
    gradedScores.push(studentData[i].textContent + "A++")
  } else if (studentData[i].textContent >= 90) {
    gradedScores.push(studentData[i].textContent + "A+")
  } else if (studentData[i].textContent >= 70) {
    gradedScores.push(studentData[i].textContent + "A")
  } else if (studentData[i].textContent >= 60) {
    gradedScores.push(studentData[i].textContent + "B")
  } else if (studentData[i].textContent >= 50) {
    gradedScores.push(studentData[i].textContent + "C")
  } else if (studentData[i].textContent >= 45) {
    gradedScores.push(studentData[i].textContent + "D")
  } else {
    gradedScores.push(studentData[i].textContent + "F")  }
  
}
const avgStuScore = (studentDataInfoArr.reduce((a,b)=> Number(a) + Number(b), 0))/5
let outputRemark = ""
 if (avgStuScore == 100) {
    outputRemark = `Absolute perfection! You hit the ceiling and scored 100% Overall. 
    Wear this flawless result with pride and keep conquering new heights!`
  } else if (avgStuScore >= 90) {
    outputRemark = `An outstanding achievement. Remember that a top score is a reflection of your hard work, never an excuse to stop growing.
    Look at where you excelled, fine-tune the final details, and chase Perfection.`
  } else if (avgStuScore >= 70) {
    outputRemark = `Outstanding performance! You are operating at an elite level. 
    Do not lift your foot off the gas—keep pushing boundaries and setting the pace!`
  } else if (avgStuScore >= 60) {
    outputRemark = `Great job! This is a highly competitive result that shows strong skills. 
    Track down the minor gaps to push yourself into that top bracket next time.`
  } else if (avgStuScore >= 50) {
    outputRemark = `Solid progress. You crossed the finish line safely, but there is clear room to scale upwards. 
    Focus on refining your approach to climb even higher.`
  } else if (avgStuScore >= 45) {
    outputRemark = `You made it through, but take this as an important wake-up call. 
    You possess much more potential than this result displays. Let's aim much higher.`
  } else {
    outputRemark = `Although a setback. Remember that a low score is just a momentary event, never your permanent identity. 
    Look at where things went wrong, build a sharper strategy, and bounce back.`
  }
const generateOutputHTML = `<div id = "for-closing">
    <p><b>Name: ${studentData[0].textContent} </b><hr id = "name"></p>
    <p><b>Age: ${studentData[1].textContent} <hr id = "stu-age"></b></p>
    <table id = "generated-table-output"width="98%" border = 1>
      <tr>
        <th width="70%">Courses</th>
        <th>Grades</th>
        </tr>
        <tr>
          <td>English</td>
          <td>${gradedScores[0]}</td>
        </tr>
        <tr>
          <td>Maths</td>
          <td>${gradedScores[1]}</td>
        </tr>
        <tr>
          <td>Physics</td>
          <td>${gradedScores[2]}</td>
        </tr>
        <tr>
          <td>Chemistry</td>
          <td>${gradedScores[3]}</td>
        </tr>
        <tr>
          <td>Biology</td>
          <td>${gradedScores[4]}</td>
        </tr>
        <tr>
          <td>Total Score</td>
          <td>${studentDataInfoArr.reduce((a,b)=> Number(a) + Number(b), 0)}</td>
        </tr>
        <tr>
          <td>Average Score</td>
          <td>${(studentDataInfoArr.reduce((a,b)=> Number(a) + Number(b), 0))/5}%</td>
        </tr>
    </table><br>
    <h3>Remark</h3>
    <hr id = "remark-hr">
    <p>${outputRemark}</p></div>`

  reportBorder.insertAdjacentHTML('beforeend', generateOutputHTML);
    }
   
//Generating A Students Report Card With The Recorded Info
searchInput.addEventListener("input", searchStudentData)
recordsTab.addEventListener("click", () => {
    recordWrap.hidden = false
    recordsTab.classList.add("is-active")
    reportWrap.hidden = true
    reportsTab.classList.remove("is-active")
})
reportsTab.addEventListener("click", () => {
    reportWrap.hidden = false
    recordsTab.classList.remove("is-active")
    recordWrap.hidden = true
    reportsTab.classList.add("is-active")
})
record.addEventListener("submit", recordStudentData)
clear.addEventListener("click", deleteStudentData)
generate.addEventListener("click", generateReport)

closeGeneratedOutput.addEventListener("click", () => {
  const forClosing = document.getElementById("for-closing")
if (forClosing){
  forClosing.outerHTML = ""
}
})



//search bar idea; give all records a universal class, 
// call them into an array with array.from....querySelector., 
// use regex to match their inner text and add hidden = true if no match is found
//also use input listener so the display responds well and you can disable the search when it is empty

/*For selecting only a specific if the listener was delegated to a parent tag 
(was used to try to avoid button automatic submission) =>
        if (!clickedUpdateBtn || !clickedUpdateBtn.classList.contains("updateRecords")) {
        return; // Guard rail: Exit early if they clicked something else
    }

        // 1. Check if the element clicked was actually an update button
        if (clickedUpdateBtn && clickedUpdateBtn.classList.contains("updateRecords")) {
        // 2. Grab the precise index directly from the dataset attribute} */


  //buttonEl.parentElement.id
  //gets the id id of the tag buttonEl's parent
  
  //buttonEl.parentElement.remove() 
  // works on the parent of a tag e.g 
  // using it for <button> in <p><button></button></p> affects <p>

  /*If the user forgets to save after clicking update, it causes an error when they try to generate a report*/