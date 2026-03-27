document.getElementsByTagName("h1")[0].style.fontSize = "6vw";

function bodyLoad(){
  let btn = document.getElementById("btn");
  btn.style.fontSize ="15px"; 
  btn.style.backgroundColor ="darkred"; 
  btn.style.borderRadius="20px"; 
  btn.style.color="white"; 
  btn.style.padding="10px"; 
  btn.style.borderStyle="dotted"; 
}

function changeTheme(){
  document.getElementById("body").style.backgroundColor="white";
  document.getElementById("nameHeading").style.backgroundColor="darkorange";
  document.getElementById("anchorTag").style.color="darkblue";
  document.getElementById("anchorTag").style.borderWidth="0px";
}

function changeImageOver(){
  document.getElementById("CartoonImg").src =  "https://i.pinimg.com/736x/09/5d/84/095d844a3ccb1878c1093722fcdf7076.jpg";
}

function changeImageLeave(){
    document.getElementById("CartoonImg").src ="https://i.pinimg.com/736x/b3/f6/f0/b3f6f029be02f555ca7468c0cd2cef69.jpg";
}