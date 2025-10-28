var tablinks = document.getElementsByClassName("tab-links");
      var tabcontents = document.getElementsByClassName("tab-contents");
      function opentab(tabname){
        for(tablink of tablinks){
            tablink.classList.remove("active-link");

        }
        for(tabcontent of tabcontents){
            tabcontent.classList.remove("active-tab");
            
        }
        event.currentTarget.classList.add("active-link");
        document.getElementById(tabname).classList.add("active-tab");
      }

var sidemenu = document.getElementById("sidemenu");

   function openmenu(){
  sidemenu.style.right = "0";
 }
   function closemenu(){
  sidemenu.style.right = "-200px";
 }

 var typed = new Typed(".text", {
  strings: ["BSIT-3C STUDENT", "MAJOR IN COMPUTER TECHNOLOGY", "MARK JAY E. CASQUEJO"],
  typeSpeed:100,
  backSpeed:50,
  backDelay:1000,
  loop:true
});