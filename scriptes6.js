class Reg {
  constructor(name, email, aadhar, type) {
    this.name = name;
    this.email = email;
    this.aadhar = aadhar;
    this.type = type;
  }
}

class Display {
  add(reg) {
    let tableBody;
    tableBody = document.getElementById("tableBody");
    let uilist = `<tr>
    <td>${reg.name}</td>
    <td>${reg.email}</td>
    <td>${reg.aadhar}</td>
    <td>${reg.type}</td>
    </tr>
    `;
    tableBody.innerHTML += uilist;
  }

  clear() {
    let regForm = document.getElementById("registerform");
    regForm.reset();
  }

  validate(reg) {
    if (reg.name.length < 2 || reg.email.length < 5 || reg.aadhar.length < 12) {
      return false;
    } else {
      return true;
    }
  }

  show(type, displayMessage) {
    let message = document.getElementById("showmessage");
    message.innerHTML = `<div class="alert alert-${type}" role="alert">
  ${displayMessage}
</div>`;
setTimeout(function(){
    message.innerHTML='';
},3000)

  }
}


// main function 
let regForm = document.getElementById('registerform')
regForm.addEventListener('submit', regFormSubmit)


function regFormSubmit(e) {
    console.log("form is getting submitted")
    let name = document.getElementById('name').value
    let email = document.getElementById('email').value
    let aadhar = document.getElementById('aadhar').value
    let male = document.getElementById('male')
    let female = document.getElementById('female')

    let gender=male.checked?male.value:female.checked?female.value:'';
    
    e.preventDefault()   //this is to prevent automatic page refresh

    let data = new Reg(name, email, aadhar, gender);
    console.log(data)
    let display = new Display();

    if (display.validate(data)) {
        display.add(data);
        display.clear();
        display.show('success', 'Registration is Successful')
    }
    else {
        display.show('danger', "Registration is failed please fill out the form properly... ")
        display.clear();
    }
}


// search functionality

let searchForm=document.querySelector('form[role="search"]');
searchForm.addEventListener('submit',function(e){
    e.preventDefault();

    // document.querySelectorAll("#tableBody tr").forEach(row => row.style.display = ''); this line of code prevent the details from being hidden after the search 



    let searchInput=searchForm.querySelector('input[type="search"]').value.toLowerCase();
    let tableRows=document.querySelectorAll("#tableBody tr");
    tableRows.forEach(row=>{
        let rowtext=row.innerText.toLowerCase();
        if(rowtext.includes(searchInput)){
            row.computedStyleMap.display='';
        }
        else{
            row.style.display='none'
        }
    })
})
