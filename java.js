let days = document.getElementById('days');
let hours = document.getElementById('hours');
let minutes = document.getElementById('minutes');
let seconds = document.getElementById('seconds');

let dd = document.getElementById('dd');
let hh = document.getElementById('hh');
let mm = document.getElementById('mm');
let ss = document.getElementById('ss');

let day_dot = document.querySelector('.day_dot');
let hr_dot = document.querySelector('.hr_dot');
let min_dot = document.querySelector('.min_dot');
let sec_dot = document.querySelector('.sec_dot');

let endDate = '01/01/2023 00:00:00';

let x = setInterval(function () {
   let now = new Date(endDate).getTime();
   let countDown = new Date().getTime();
   let distance = now - countDown;


   let d = Math.floor(distance / (1000 * 60 * 60 *
      24));

   let h = Math.floor((distance % (1000 * 60 * 60 *
      24)) / (1000 * 60 * 60));

   let m = Math.floor((distance % (1000 * 60 *
      60)) / (1000 * 60));

   let s = Math.floor((distance % (1000 * 60)) /
      (1000));

   days.innerHTML = d + "<br><span>Days<span>";
   hours.innerHTML = h + "<br><span>Hours<span>";
   minutes.innerHTML = m + "<br><span>Minutes<span>";
   seconds.innerHTML = s + "<br><span>Seconds<span>";



   dd.style.strokeDashoffset = 440 - (440 * d) / 365;
})