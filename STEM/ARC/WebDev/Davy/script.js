function arcLink() {
    window.open("https://aberrobotics.club", target="_blank");
  }
  
  function showV1() { 
      var button1 = document.getElementById('b1');
      var button2 = document.getElementById('b2');
      var button3 = document.getElementById('b3');
      
      var v1 = document.getElementById ("version1"); 
      var v2 = document.getElementById ("version2"); 
      var v3 = document.getElementById ("version3"); 
      
      v1.style.display = "block"; 
      v2.style.display = "none"; 
      v3.style.display = "none";
  
      button1.classList.add("active");
      button2.classList.remove('active');
      button3.classList.remove('active');
  }
  
  function showV2() { 
      var button1 = document.getElementById('b1');
      var button2 = document.getElementById('b2');
      var button3 = document.getElementById('b3');
      
      var v1 = document.getElementById ("version1"); 
      var v2 = document.getElementById ("version2"); 
      var v3 = document.getElementById ("version3"); 
      
      v1.style.display = "none"; 
      v2.style.display = "block"; 
      v3.style.display = "none"; 
  
      button1.classList.remove('active');
      button2.classList.add('active');
      button3.classList.remove('active');
  }
  
  function showV3() { 
      var button1 = document.getElementById('b1');
      var button2 = document.getElementById('b2');
      var button3 = document.getElementById('b3');
      
      var v1 = document.getElementById ("version1"); 
      var v2 = document.getElementById ("version2"); 
      var v3 = document.getElementById ("version3"); 
      
      v1.style.display = "none"; 
      v2.style.display = "none"; 
      v3.style.display = "block"; 
  
      button1.classList.remove('active');
      button2.classList.remove('active');
      button3.classList.add('active');
  }
  
  
  