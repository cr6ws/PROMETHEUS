const form = document.querySelector('.logincase form');
const usernameInput = document.querySelector('.logincase input[type="text"]');
const passwordInput = document.querySelector('.logincase input[type="password"]');

form.addEventListener('submit', function(event) {
  event.preventDefault(); 

  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();

  if (username === 'djentleo' && password === 'bsit1dcmu') {
    window.location.href = 'PROMETHEUS.html';
  } else if (username === '12345678' && password === '12345678') {
    window.location.href = 'PROMETHEUS.html';
  } else if (username === 'admin' && password === 'admin') {
    window.location.href = 'PROMETHEUS.html';
  } else if (username === '' && password === '') {
    alert('Please input your email & password.');
  } else {
    alert('The email or mobile number you entered is not connected to an account.');
  }
});

function showDateTime() {
    var date = new Date();
    var dayOfMonth = date.getDate();
    var year = date.getFullYear();
    var month = date.getMonth() + 1;
    var hours = date.getHours();
    var minutes = date.getMinutes();
    var ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    var dateString = dayOfMonth + "/" + month + "/" + year;
    var timeString = hours + ":" + minutes + " " + ampm;
    var dateTimeString = dateString + " " + timeString;
    document.getElementById("datetime").innerHTML = dateTimeString;
  }
  
  setInterval(showDateTime, 1000);
  